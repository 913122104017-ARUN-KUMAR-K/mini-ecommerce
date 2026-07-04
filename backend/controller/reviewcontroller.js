import reviewmodel from "../models/review.js";
import productmodel from "../models/productmodel.js";

export const createReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product id is required" });
    }

    const product = await productmodel.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const alreadyReviewed = await reviewmodel.findOne({
      product: productId,
      user: req.user.id,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ message: "You already reviewed this product" });
    }

    const review = await reviewmodel.create({
      product: productId,
      user: req.user.id,
      rating: rating || 0,
      comment,
    });

    product.review.push(review._id);

    const reviews = await reviewmodel.find({ product: productId });

    product.numofreview = reviews.length;

    const totalRating = reviews.reduce((sum, item) => sum + (item.rating || 0), 0);
    product.averagerating = reviews.length > 0 ? totalRating / reviews.length : 0;

    await product.save();

    const populatedReview = await reviewmodel
      .findById(review._id)
      .populate("user", "name email");

    res.status(201).json({
      message: "Review added successfully",
      review: populatedReview,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to create review" });
  }
};

export const getProductReviews = async (req, res) => {
  try {
    const productId = req.params.id;

    const reviews = await reviewmodel
      .find({ product: productId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

export const updateReview = async (req, res) => {
  try {
    const reviewId = req.params.id;
    const { rating, comment } = req.body;

    const review = await reviewmodel.findById(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to edit this review" });
    }

    review.comment = comment ?? review.comment;
    review.rating = rating ?? review.rating;

    await review.save();

    const reviews = await reviewmodel.find({ product: review.product });
    const product = await productmodel.findById(review.product);

    product.numofreview = reviews.length;

    const totalRating = reviews.reduce((sum, item) => sum + (item.rating || 0), 0);
    product.averagerating = reviews.length > 0 ? totalRating / reviews.length : 0;

    await product.save();

    const updatedReview = await reviewmodel
      .findById(reviewId)
      .populate("user", "name email");

    res.status(200).json({
      message: "Review updated successfully",
      review: updatedReview,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to update review" });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const reviewId = req.params.id;

    const review = await reviewmodel.findById(reviewId);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed to delete this review" });
    }

    const productId = review.product;

    await productmodel.findByIdAndUpdate(productId, {
      $pull: { review: reviewId },
    });

    await reviewmodel.findByIdAndDelete(reviewId);

    const reviews = await reviewmodel.find({ product: productId });
    const product = await productmodel.findById(productId);

    product.numofreview = reviews.length;

    const totalRating = reviews.reduce((sum, item) => sum + (item.rating || 0), 0);
    product.averagerating = reviews.length > 0 ? totalRating / reviews.length : 0;

    await product.save();

    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to delete review" });
  }
};