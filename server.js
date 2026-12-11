const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const cors = require("cors");
const dotenv = require("dotenv");
const Users = require("./src/models/user.model.js");
const { connectToDB } = require("./src/config/database");

const userRouter = require("./src/routes/user.router");
const User = require("./src/models/user.model");
const Otp = require("./src/routes/otp.router");
const musicRouter = require("./src/routes/music.router");
const artistRouter = require("./src/routes/artist.router");
const genreRouter = require("./src/routes/genre.router");
const categoryRouter = require("./src/routes/category.router");
const playlistRouter = require("./src/routes/playlist.router");
const reviewRouter = require("./src/routes/reviews.router");
const reviewv2Router = require("./src/routes/reviews.v2.router.js");
const reviewv3Router = require("./src/routes/review.v3.router.js");
const FeaturedStreamingRouter = require("./src/routes/FeaturedStreaming.router");
const uploadRouter = require("./src/routes/file.router.js");
const showCategoryRouter = require("./src/routes/showcategory.router");
const languageRouter = require("./src/routes/language.router");
const coinRouter = require("./src/routes/coin.router");
const mediaRouter = require("./src/routes/media.router");
const autoRouter = require("./src/routes/auto.router");
const homeRouter = require("./src/routes/home.router");
const searchRouter = require("./src/routes/search.router");
const notificationRouter = require("./src/routes/notification.router");
const templateRouter = require("./src/routes/template.router");
const saveRouter = require("./src/routes/save.router");
const adminRouter = require("./src/routes/admin.router");
const resumeRouter = require("./src/routes/resume.router");
const listenRouter = require("./src/routes/listen.router");
const likeRouter = require("./src/routes/like.router");
const searchHistory = require("./src/routes/search.history");
const HomeSection = require("./src/routes/types.router");
const HomeShows = require("./src/routes/homeShow.router.js");
const analytics = require("./src/routes/analytics.router.js");
const homePage = require("./src/routes/homePage.router.js");
const Podcast = require("./src/routes/podcast.router.js");
const UserNotificationRouter = require("./src/routes/userNotification.router.js");
const s3Router = require("./src/routes/s3file.router.js");
const qaRouter = require("./src/routes/Q&A.router.js");
const rssRouter = require("./src/routes/rss.router.js");
const favEpisodeRouter = require("./src/routes/favEpisode.router.js");
const reportRouter = require("./src/routes/report.router.js");



const app = express();
app.use(cors()); // Enable CORS for all routes
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json({ limit: "50mb" }));
app.use(passport.initialize());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

dotenv.config();
connectToDB();




passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });
        if (!user) {
          return done(null, false, { message: "Incorrect email or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          return done(null, false, { message: "Incorrect email or password" });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

app.use("/api/users", userRouter);
app.use("/api/otp", Otp);
app.use("/api/music", musicRouter);
app.use("/api/artists", artistRouter);
app.use("/api/media", mediaRouter);
app.use("/api/genres", genreRouter);
app.use("/api/category", categoryRouter);
app.use("/api/playlists", playlistRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/v2/reviews", reviewv2Router);
app.use("/api/v3/reviews", reviewv3Router);
app.use("/api/shows", FeaturedStreamingRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/languages", languageRouter);
app.use("/api/showcategory/", showCategoryRouter);
app.use("/api/coin/", coinRouter);
app.use("/api/auto/", autoRouter);
app.use("/api/home/", homeRouter);
app.use("/api/v2/home/", homeRouter);
app.use("/api/search/", searchRouter);
app.use("/api/notification", notificationRouter);
app.use("/api/template", templateRouter);
app.use("/api/save-notification", saveRouter);
app.use("/api/admin", adminRouter);
app.use("/api/resumePlayback", resumeRouter);
app.use("/api/ContinueListening", listenRouter);
app.use("/api/like", likeRouter);
app.use("/api/searchHistory", searchHistory);
app.use("/api/home-section", HomeSection);
app.use("/api/home-shows", HomeShows);
app.use("/api/analytics", analytics);
app.use("/api/home-page", homePage);
app.use("/api/podcast", Podcast);
app.use("/api/userNotification", UserNotificationRouter);
app.use("/api/newUpload", s3Router);
app.use("/api/qa", qaRouter);
app.use("/rss", rssRouter);
app.use("/api/favEpisode", favEpisodeRouter);
app.use("/api/report", reportRouter);


app.listen(3500, () => {
  console.log("🎸 Server started on port 3500 🎸");
});
