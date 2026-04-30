import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { LGBTQSelfCare } from "./components/LGBTQSelfCare";
import { LGBTQTips } from "./components/LGBTQTips";
import { LGBTQMythsFacts } from "./components/LGBTQMythsFacts";
import { LesbianGuide } from "./components/LesbianGuide";
import { GayGuide } from "./components/GayGuide";
import { BisexualGuide } from "./components/BisexualGuide";
import { TransGuide } from "./components/TransGuide";
import { LGBTQArticles } from "./components/LGBTQArticles";
import { LGBTQArticleDetail } from "./components/LGBTQArticleDetail";
import { LGBTQMythDetail } from "./components/LGBTQMythDetail";
import { FindYourCommunity } from "./components/FindYourCommunity";
import { SetGentleBoundaries } from "./components/SetGentleBoundaries";
import { HonorYourIdentity } from "./components/HonorYourIdentity";
import { AffirmingSelfTalk } from "./components/AffirmingSelfTalk";
import { CreateSafeSpaces } from "./components/CreateSafeSpaces";
import { ProcessGriefLoss } from "./components/ProcessGriefLoss";
import { LGBTQAssessments } from "./components/LGBTQAssessments";

function App() {
  return (
    <Router basename="/lgbtq_self_care">
      <Routes>
        <Route path="/" element={<LGBTQSelfCare />} />
        <Route path="/lgbtq-self-care" element={<Navigate to="/" replace />} />
        <Route path="/lgbtq-tips" element={<LGBTQTips />} />
        <Route path="/lgbtq-myths-facts" element={<LGBTQMythsFacts />} />
        <Route path="/lgbtq-articles" element={<LGBTQArticles />} />
        <Route path="/lgbtq-article/:articleId" element={<LGBTQArticleDetail />} />
        <Route path="/lgbtq-myth/:mythId" element={<LGBTQMythDetail />} />
        <Route path="/find-your-community" element={<FindYourCommunity />} />
        <Route path="/set-gentle-boundaries" element={<SetGentleBoundaries />} />
        <Route path="/honor-your-identity" element={<HonorYourIdentity />} />
        <Route path="/affirming-self-talk" element={<AffirmingSelfTalk />} />
        <Route path="/create-safe-spaces" element={<CreateSafeSpaces />} />
        <Route path="/process-grief-loss" element={<ProcessGriefLoss />} />
        <Route path="/lesbian-guide" element={<LesbianGuide />} />
        <Route path="/gay-guide" element={<GayGuide />} />
        <Route path="/bisexual-guide" element={<BisexualGuide />} />
        <Route path="/trans-guide" element={<TransGuide />} />
        <Route path="/lgbtq-assessments" element={<LGBTQAssessments />} />
        {/* Placeholder for other routes to make them "working" */}
        <Route path="*" element={<LGBTQSelfCare />} />
      </Routes>
    </Router>
  );
}

export default App;
