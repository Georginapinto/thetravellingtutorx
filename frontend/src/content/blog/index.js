// Every published article, newest first. Add new articles here.
import aStar from "./how-to-get-an-a-star-in-aqa-a-level-sociology.js";
import twentyMark from "./how-to-answer-a-20-mark-sociology-question.js";
import paper1 from "./aqa-sociology-paper-1-revision-guide.js";
import evaluate from "./how-to-evaluate-sociological-theories.js";
import sociologists from "./most-important-sociologists-aqa-a-level-sociology.js";
import essays from "./how-to-improve-your-sociology-essays.js";
import technique from "./aqa-sociology-exam-technique-what-examiners-look-for.js";

export const ARTICLES = [aStar, twentyMark, paper1, evaluate, sociologists, essays, technique];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
