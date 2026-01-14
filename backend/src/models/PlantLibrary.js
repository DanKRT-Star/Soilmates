import mongoose from "mongoose";
import crypto from "crypto";

const perenualCacheSchema = new mongoose.Schema({
  endpoint: {
    type: String,
    required: true,
    index: true
  },
  queryHash: {
    type: String,
    required: true,
    index: true
  },
  queryParams: {
    type: Object,
    default: {}
  },
  response: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: true
  }
}, {
  timestamps: true
});

// TTL index to automatically delete expired documents
perenualCacheSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Compound index for faster lookups
perenualCacheSchema.index({ endpoint: 1, queryHash: 1 }, { unique: true });

// Helper function to create hash from query params
perenualCacheSchema.statics.createQueryHash = function(queryParams = {}) {
  // Sort keys to ensure consistent hashing
  const sortedParams = Object.keys(queryParams)
    .sort()
    .reduce((acc, key) => {
      acc[key] = queryParams[key];
      return acc;
    }, {});
  
  const queryString = JSON.stringify(sortedParams);
  return crypto.createHash('md5').update(queryString).digest('hex');
};

// Find cached data
perenualCacheSchema.statics.findCache = async function(endpoint, queryParams = {}) {
  const queryHash = this.createQueryHash(queryParams);
  
  return this.findOne({
    endpoint,
    queryHash,
    expiresAt: { $gt: new Date() }
  });
};

// Set/Update cache
perenualCacheSchema.statics.setCache = async function(endpoint, queryParams, response, ttlHours = 24) {
  const queryHash = this.createQueryHash(queryParams);
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + ttlHours);
  
  return this.findOneAndUpdate(
    { endpoint, queryHash },
    { 
      queryParams, 
      response, 
      expiresAt 
    },
    { 
      upsert: true, 
      new: true 
    }
  );
};

// Delete cache for specific endpoint
perenualCacheSchema.statics.deleteCache = async function(endpoint, queryParams = null) {
  if (queryParams) {
    const queryHash = this.createQueryHash(queryParams);
    return this.deleteOne({ endpoint, queryHash });
  }
  
  // Delete all cache entries for this endpoint
  return this.deleteMany({ endpoint });
};

// Get cache statistics
perenualCacheSchema.statics.getCacheStats = async function() {
  const total = await this.countDocuments();
  const expired = await this.countDocuments({ expiresAt: { $lte: new Date() } });
  const active = total - expired;
  
  const endpointStats = await this.aggregate([
    {
      $match: { expiresAt: { $gt: new Date() } }
    },
    {
      $group: {
        _id: '$endpoint',
        count: { $sum: 1 }
      }
    }
  ]);
  
  return {
    total,
    active,
    expired,
    byEndpoint: endpointStats
  };
};

export const perenualCache = mongoose.model('PerenualCache', perenualCacheSchema);