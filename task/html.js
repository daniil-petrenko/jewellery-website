import gulp from 'gulp';
import postcss from "gulp-postcss"; // <= Comment if don't use Tailwind
import tailwindcss from "@tailwindcss/postcss"; // <= Comment if don't use Tailwind

// Config
import path from '../config/path.js';
import app from '../config/app.js';

// Plagins
import plumber from 'gulp-plumber';
import notify from 'gulp-notify';
import fileInclude from 'gulp-file-include';
import htmlmin from 'gulp-htmlmin';
import size from 'gulp-size';
import webpHtml from 'gulp-webp-html';

export const html = () => {
	return gulp.src(path.html.src)
		.pipe(plumber({
			errorHandler: notify.onError(error => ({
				title: 'HTML',
				message: error.message
			}))
		}))
		.pipe(fileInclude())
		.pipe(webpHtml())
		.pipe(size({ title: 'Before size' }))
		.pipe(htmlmin(app.htmlmin))
		.pipe(size({ title: 'After size' }))
		.pipe(gulp.dest(path.html.dest))
}

export const htmlTW = () => {
   return gulp.src('./src/css/style.css')
      .pipe(postcss([
         tailwindcss()
      ]))
      .pipe(gulp.dest(path.css.dest))
}
