import express from "express";
import { addBook, allBooks, bookbyAuthor, bookByGenre, bookByTitle, deleteBookData, getBookin2012, updateByIdRating, updateBytitle } from "../controller/book.controller.js";

const bookRouter = express.Router();

bookRouter.route("/add").post(addBook);
bookRouter.route("/").get(allBooks);
bookRouter.route("/title/:bookTitle").get(bookByTitle);
bookRouter.route("/author/:author").get(bookbyAuthor);
bookRouter.route("/genre").get(bookByGenre);
bookRouter.route("/releasedyear").get(getBookin2012);
bookRouter.route("/rating/:id").put(updateByIdRating);
bookRouter.route("/rating/title/:title").put(updateBytitle);
bookRouter.route("/delete/:id").delete(deleteBookData);

export default bookRouter