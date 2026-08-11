import computerVisionVideo from "../../../assets/courseVideos/Computer Vision V2.mp4";

import generativeAiVideo from "../../../assets/courseVideos/Gwr Video Mvp.mp4";

import machineLearningVideo from "../../../assets/courseVideos/Machine Learning V2.mp4";

import mathematicalOptimizationVideo from "../../../assets/courseVideos/Mathematical Optimisation V2.mp4";

import reinforcementLearningVideo from "../../../assets/courseVideos/Reinforcement Learning V2.mp4";

import visualOdometryVideo from "../../../assets/courseVideos/Visual Odometry V2.mp4";

import heroBannerVideo from "../../../assets/course_videos/Hero-banner.mp4";

export const getCourseVideo = (title: string): string => {
  const t = (title || "").toLowerCase();
  if (t.includes("machine learning")) {
    return machineLearningVideo;
  }
  if (t.includes("computer vision")) {
    return computerVisionVideo;
  }
  if (t.includes("generative ai") || t.includes("genai")) {
    return generativeAiVideo;
  }
  if (t.includes("mathematical optimisation") || t.includes("mathematical optimization")) {
    return mathematicalOptimizationVideo;
  }
  if (t.includes("reinforcement learning")) {
    return reinforcementLearningVideo;
  }
  if (t.includes("visual odometry") || t.includes("robotics and visual navigation")) {
    return visualOdometryVideo;
  }
  return heroBannerVideo;
};
