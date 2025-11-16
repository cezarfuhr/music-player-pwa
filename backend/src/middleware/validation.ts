import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errorMessage = error.details
        .map(detail => detail.message)
        .join(', ');
      throw new AppError(errorMessage, 400);
    }

    next();
  };
};

export const songSchema = Joi.object({
  title: Joi.string().required().min(1).max(200),
  artist: Joi.string().required().min(1).max(200),
  album: Joi.string().optional().max(200),
  duration: Joi.number().required().min(0),
  genre: Joi.string().optional().max(100),
  year: Joi.number().optional().min(1900).max(new Date().getFullYear())
});

export const updateSongSchema = Joi.object({
  title: Joi.string().optional().min(1).max(200),
  artist: Joi.string().optional().min(1).max(200),
  album: Joi.string().optional().max(200),
  duration: Joi.number().optional().min(0),
  genre: Joi.string().optional().max(100),
  year: Joi.number().optional().min(1900).max(new Date().getFullYear())
}).min(1);

export const playlistSchema = Joi.object({
  name: Joi.string().required().min(1).max(200),
  description: Joi.string().optional().max(500),
  songs: Joi.array().items(Joi.string()).optional()
});

export const updatePlaylistSchema = Joi.object({
  name: Joi.string().optional().min(1).max(200),
  description: Joi.string().optional().max(500),
  songs: Joi.array().items(Joi.string()).optional()
}).min(1);
