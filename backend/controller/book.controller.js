import mongoose from "mongoose";
import bookModel from "../model/book.model.js";

export const addBook = async (req, res) => {
    try {
        // console.log(req.body)
        const {
            title,
            author,
            publishedYear,
            genre,
            language,
            country,
            rating,
            summary,
            coverImageUrl,
        } = req.body;

        if (!title || !author || !publishedYear || !language) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const bookData = new bookModel({
            title,
            author,
            publishedYear,
            genre,
            language,
            country,
            rating,
            summary,
            coverImageUrl,
        });

        const result = await bookData.save();

        return res.status(201).json({
            success: true,
            message: "Data saved successfully in Db",
            data: result,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const allBooks = async (req, res) => {
    try {
        const allBook = await bookModel.find();

        if (!allBook || allBook.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: allBook,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const bookByTitle = async (req, res) => {
    try {
        const { bookTitle } = req.params;

        if (!bookTitle) {
            return res.status(400).json({
                success: false,
                message: "book title is missing",
            });
        }

        const bookExist = await bookModel.findOne({ title: bookTitle });

        if (!bookExist) {
            return res.status(404).json({
                success: false,
                message: "Book not exist.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: bookExist,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const bookbyAuthor = async (req, res) => {
    try {
        const { author } = req.params;

        if (!author) {
            return res.status(400).json({
                success: false,
                message: "Author name is missing.",
            });
        }

        const authorExist = await bookModel.findOne({ author: author });

        if (!authorExist) {
            return res.status(404).json({
                success: false,
                message: "Author not exist",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: authorExist,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const bookByGenre = async (req, res) => {
    try {
        const bookExist = await bookModel.find({ genre: "Business" });

        if (!bookExist || bookExist.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not Exist",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: bookExist,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const getBookin2012 = async (req, res) => {
    try {
        const book = await bookModel.find({ publishedYear: 2012 });

        if (!book || book.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not exist",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Data fetch successfully",
            data: book,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const updateByIdRating = async (req, res) => {
    try {
        const { id } = req.params;

        const { rating } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id is missing.",
            });
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({
                success: false,
                message: "Invalid Id format.",
            });
        }

        if (!rating) {
            return res.status(400).json({
                success: false,
                message: "Rating value not exist.",
            });
        }

        const bookExist = await bookModel.findById(id);

        if (!bookExist) {
            return res.status(404).json({
                success: false,
                message: "Book does not exist.",
            });
        };

        const data = {
            title: bookExist.title,
            author: bookExist.author,
            publishedYear: bookExist.publishedYear,
            genre: bookExist.genre,
            language: bookExist.language,
            country: bookExist.country,
            rating: rating || bookExist.rating,
            summary: bookExist.summary,
            coverImageUrl: bookExist.coverImageUrl
        };

        const updateBook = await bookModel.findByIdAndUpdate(id, data, { new: true });

        if (!updateBook) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "Data not updated."
                });
        };

        return res
            .status(200)
            .json({
                success: true,
                message: "Data update successfully.",
                data: updateBook
            });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

export const updateBytitle = async (req, res) => {
    try {
        const { title } = req.params;
        const { publishedYear, rating } = req.body;

        if (!title) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "Title params is missing."
                });
        };

        if (!publishedYear || !rating) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "PublishedYear and rating are missing."
                });
        };

        const bookExist = await bookModel.findOne({ title: title });

        if (!bookExist) {
            return res
                .status(404)
                .json({
                    success: false,
                    message: "Book does not exist."
                });
        };

        const data = {
            title: bookExist.title,
            author: bookExist.author,
            publishedYear: publishedYear || bookExist.publishedYear,
            genre: bookExist.genre,
            language: bookExist.language,
            country: bookExist.country,
            rating: rating || bookExist.rating,
            summary: bookExist.summary,
            coverImageUrl: bookExist.coverImageUrl
        };

        const updateData = await bookModel.findOneAndUpdate({ title: title }, data, { new: true });

        if (!updateData) {
            return res
                .status(404)
                .json({
                    success: false,
                    message: "Book does not exist."
                });
        };

        return res
            .status(200)
            .json({
                success: true,
                message: "Data update successfully.",
                data: updateData
            })
    } catch (error) {
        return res
            .status(500)
            .json({
                success: false,
                message: "Internal Server Error",
                error: error.message
            })
    }
};

export const deleteBookData = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "Id is missing."
                });
        };

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res
                .status(404)
                .json({
                    success: false,
                    message: "Invalid id"
                });
        };

        const bookExist = await bookModel.findById(id);

        if (!bookExist) {
            return res
                .status(404)
                .json({
                    success: false,
                    message: "Book not found."
                });
        };

        const deleteData = await bookModel.findByIdAndDelete(id);

        if (!deleteData) {
            return res
                .status(404)
                .json({
                    success: false,
                    message: "Error occured from data deleted."
                });
        };

        return res
            .status(200)
            .json({
                success: true,
                message: "Data Deleted successfully."
            })

    } catch (error) {
        return res
            .status(500)
            .json({
                success: false,
                message: "Internal Server Error",
                error: error.message
            })
    }
}


