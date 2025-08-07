const {
  createArticlePageCtrl,
  getAllArticlePagesCtrl,
  getSingleArticlePageCtrl,
  updateArticlePageCtrl,
  deleteArticlePageCtrl,
} = require("../controllers/articlePageController");
const { softVerifyToken } = require("../middlewares/softVerifyToken");

const router = require("express").Router();

// /api/v0/pages/
router.route("/").post(createArticlePageCtrl).get(softVerifyToken, getAllArticlePagesCtrl);

// /api/v0/pages/:pageName/:lang
router
  .route("/:pageName/:lang")
  .get(getSingleArticlePageCtrl)
  .put(updateArticlePageCtrl)
  .delete(deleteArticlePageCtrl);

module.exports = router;
