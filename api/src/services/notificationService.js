const Notification = require("../models/Notification");

const createNotification = async (recipient, type, title, message, relatedId, actor) => {
  try {
    const notification = new Notification({
      recipient,
      type,
      title,
      message,
      relatedId,
      actor,
    });

    await notification.save();
    return notification;
  } catch (error) {
    console.error("Create notification error:", error);
    throw new Error("Error creating notification");
  }
};

const createDonationNotification = async (ngoId, campaignId, donorId, amount) => {
  try {
    // Get donor and campaign details
    const [donor, campaign] = await Promise.all([
      require("../models/User").findById(donorId).select("name firstName lastName"),
      require("../models/Campaign").findById(campaignId).select("title")
    ]);

    const donorName = donor?.name || donor?.firstName || donor?.lastName || "Someone";
    const campaignTitle = campaign?.title || "your campaign";
    
    // Truncate campaign title if too long
    const truncatedTitle = campaignTitle.length > 30 ? campaignTitle.substring(0, 30) + "..." : campaignTitle;
    
    const title = "New Donation!";
    const message = `${donorName} donated NPR ${amount.toLocaleString()} to "${truncatedTitle}"`;
    
    return await createNotification(
      ngoId,
      "donation",
      title,
      message,
      campaignId,
      donorId
    );
  } catch (error) {
    console.error("Create donation notification error:", error);
    throw new Error("Error creating donation notification");
  }
};

const createLikeNotification = async (ngoId, impactPostId, actorId) => {
  try {
    // Get actor and impact post details
    const [actor, impactPost] = await Promise.all([
      require("../models/User").findById(actorId).select("name firstName lastName"),
      require("../models/ImpactPost").findById(impactPostId).select("content")
    ]);

    const actorName = actor?.name || actor?.firstName || actor?.lastName || "Someone";
    const postContent = impactPost?.content || "";
    
    // Truncate content for notification (like Facebook)
    const truncatedContent = postContent.length > 50 ? postContent.substring(0, 50) + "..." : postContent;
    
    const title = "New Like!";
    const message = `${actorName} liked your post: "${truncatedContent}"`;
    
    return await createNotification(
      ngoId,
      "like",
      title,
      message,
      impactPostId,
      actorId
    );
  } catch (error) {
    console.error("Create like notification error:", error);
    throw new Error("Error creating like notification");
  }
};

const createCommentNotification = async (ngoId, impactPostId, actorId) => {
  try {
    // Get actor and impact post details
    const [actor, impactPost] = await Promise.all([
      require("../models/User").findById(actorId).select("name firstName lastName"),
      require("../models/ImpactPost").findById(impactPostId).select("content")
    ]);

    const actorName = actor?.name || actor?.firstName || actor?.lastName || "Someone";
    const postContent = impactPost?.content || "";
    
    // Truncate content for notification (like Facebook)
    const truncatedContent = postContent.length > 50 ? postContent.substring(0, 50) + "..." : postContent;
    
    const title = "New Comment!";
    const message = `${actorName} commented on your post: "${truncatedContent}"`;
    
    return await createNotification(
      ngoId,
      "comment",
      title,
      message,
      impactPostId,
      actorId
    );
  } catch (error) {
    console.error("Create comment notification error:", error);
    throw new Error("Error creating comment notification");
  }
};

module.exports = {
  createNotification,
  createDonationNotification,
  createLikeNotification,
  createCommentNotification,
};
