'use strict';

var gulp = require('gulp');
var rename = require('gulp-rename');
var uglify = require('gulp-uglify');
var eslint = require('gulp-eslint-new');

var DEST = 'build/';

gulp.task('default', function() {
	return gulp.src('src/waitingfor.js')
	.pipe(eslint())
	.pipe(eslint.format())
	.pipe(eslint.failAfterError())
	.pipe(rename('bootstrap-waitingfor.js'))
	.pipe(gulp.dest(DEST))
	.pipe(uglify())
	.pipe(rename({ extname: '.min.js' }))
	.pipe(gulp.dest(DEST));
});
