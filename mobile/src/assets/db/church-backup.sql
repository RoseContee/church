/*
Navicat SQLite Data Transfer

Source Server         : church
Source Server Version : 30714
Source Host           : :0

Target Server Type    : SQLite
Target Server Version : 30714
File Encoding         : 65001

Date: 2022-12-26 23:08:51
*/

PRAGMA foreign_keys = OFF;

-- ----------------------------
-- Table structure for favorite_books
-- ----------------------------
DROP TABLE IF EXISTS "main"."favorite_books";
CREATE TABLE "favorite_books" (
"curriculum_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"page"  INTEGER NOT NULL,
"real_page"  TEXT(5),
"paragraph"  TEXT NOT NULL,
PRIMARY KEY ("curriculum_id" ASC)
);

-- ----------------------------
-- Records of favorite_books
-- ----------------------------

-- ----------------------------
-- Table structure for favorite_colorings
-- ----------------------------
DROP TABLE IF EXISTS "main"."favorite_colorings";
CREATE TABLE "favorite_colorings" (
"coloring_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"page"  INTEGER NOT NULL,
"real_page"  TEXT(5),
"path"  TEXT NOT NULL,
PRIMARY KEY ("coloring_id" ASC)
);

-- ----------------------------
-- Records of favorite_colorings
-- ----------------------------

-- ----------------------------
-- Table structure for favorite_songs
-- ----------------------------
DROP TABLE IF EXISTS "main"."favorite_songs";
CREATE TABLE "favorite_songs" (
"song_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"title"  TEXT(255) NOT NULL,
"link"  TEXT(255) NOT NULL,
PRIMARY KEY ("song_id" ASC)
);

-- ----------------------------
-- Records of favorite_songs
-- ----------------------------

-- ----------------------------
-- Table structure for favorite_videos
-- ----------------------------
DROP TABLE IF EXISTS "main"."favorite_videos";
CREATE TABLE "favorite_videos" (
"video_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"title"  TEXT(255) NOT NULL,
"link"  TEXT(255) NOT NULL,
PRIMARY KEY ("video_id" ASC)
);

-- ----------------------------
-- Records of favorite_videos
-- ----------------------------

-- ----------------------------
-- Table structure for sermonettes
-- ----------------------------
DROP TABLE IF EXISTS "main"."sermonettes";
CREATE TABLE "sermonettes" (
"sermonette_id"  INTEGER NOT NULL,
"title"  TEXT(255) NOT NULL,
"link"  TEXT(255) NOT NULL,
"created_at"  INTEGER NOT NULL,
PRIMARY KEY ("sermonette_id")
);

-- ----------------------------
-- Records of sermonettes
-- ----------------------------

-- ----------------------------
-- Table structure for songs
-- ----------------------------
DROP TABLE IF EXISTS "main"."songs";
CREATE TABLE "songs" (
"song_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"title"  TEXT(255) NOT NULL,
"path"  TEXT(255) NOT NULL,
PRIMARY KEY ("song_id" ASC)
);

-- ----------------------------
-- Records of songs
-- ----------------------------

-- ----------------------------
-- Table structure for videos
-- ----------------------------
DROP TABLE IF EXISTS "main"."videos";
CREATE TABLE "videos" (
"video_id"  INTEGER NOT NULL,
"book_id"  INTEGER NOT NULL,
"document"  TEXT(255) NOT NULL,
"chapter"  TEXT(255),
"section"  TEXT(255),
"title"  TEXT(255) NOT NULL,
"path"  TEXT(255) NOT NULL,
PRIMARY KEY ("video_id" ASC)
);

-- ----------------------------
-- Records of videos
-- ----------------------------
