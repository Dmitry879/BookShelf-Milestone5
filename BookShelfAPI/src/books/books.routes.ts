import express from 'express';
import { Router } from 'express';
import * as BookController from './books.controller.ts';
import { upload } from '../middleware/upload.middleware.ts';

const router = Router();

router.get('/books', (req, res, next) => {
  
  if (req.query.titleSearch !== undefined) {
    return BookController.readBooksByTitleSearch(req, res, next);
  }

  if (req.query.authorSearch != undefined) {
    return BookController.readBooksByAuthorSearch(req, res, next);
  }

  return BookController.readBooks(req, res, next);
});

router.get('/books/:id', BookController.readBookById);

router.post('/books/upload', upload.single('cover'), (req, res) => {
  if (!req.file) {
    res.status(400).json({
      message: 'No image uploaded.'
    });
    return;
  }

  res.status(200).json({
    coverImage: `/uploads/${req.file.filename}`
  });
})

router.post('/books', BookController.createBook);

router.put('/books/:id', BookController.updateBook);

router.delete('/books/:id', BookController.deleteBook);

export default router;