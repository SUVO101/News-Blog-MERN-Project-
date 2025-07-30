const mongoose = require('mongoose');
const slugify = require('slugify');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    timestamps: {
        type: Date,
        default: Date.now
    }
});

// Automatically generate slug from name
categorySchema.pre('validate', function(next) {
    this.slug = slugify(this.name, { lower: true });
    next();
});

// ✅ Safe model definition: check if model already exists
const Category = mongoose.models.Category || mongoose.model('Category', categorySchema);

module.exports = Category;
