import { useMemo } from "react";

function findTags(text) {
  return (text.match(/#[\p{L}0-9_]+/gu) || []).length;
}

/**
 * usePostValidator
 * Given the current post body, attachments, and the list of active
 * platform rule objects, returns a validation report keyed by platform.
 */
export function usePostValidator(body, attachments, platforms) {
  return useMemo(() => {
    const report = {};

    platforms.forEach((platform) => {
      const length = body.length;
      const tagCount = findTags(body);
      const attachmentCount = attachments.length;
      const overChar = length > platform.maxChars;
      const closeToLimit =
        !overChar && platform.maxChars - length <= Math.max(15, platform.maxChars * 0.08);
      const overTags = tagCount > platform.maxTags;
      const overAttachments = attachmentCount > platform.maxAttachments;
      const badTypes = attachments
        .filter((a) => !platform.acceptedMedia.includes(a.kind))
        .map((a) => `"${a.label}" (${a.kind}) can't be posted on ${platform.name}`);
      const needsMedia = Boolean(platform.requiresMedia) && attachmentCount === 0;

      const problems = [];
      const notices = [];

      if (overChar) problems.push(`${length - platform.maxChars} characters over the ${platform.maxChars} limit for ${platform.name}.`);
      if (overTags) problems.push(`${tagCount} hashtags used, ${platform.name} allows ${platform.maxTags}.`);
      if (overAttachments) problems.push(`${attachmentCount} attachments added, ${platform.name} allows ${platform.maxAttachments}.`);
      if (badTypes.length) problems.push(...badTypes);
      if (needsMedia) problems.push(`${platform.name} requires at least one attachment.`);
      if (closeToLimit) notices.push(`Only ${platform.maxChars - length} characters left.`);
      if (length === 0) notices.push("Nothing written yet.");

      report[platform.key] = {
        length,
        limit: platform.maxChars,
        tagCount,
        tagLimit: platform.maxTags,
        attachmentCount,
        attachmentLimit: platform.maxAttachments,
        problems,
        notices,
        ready: problems.length === 0 && length > 0,
      };
    });

    const canPublish =
      platforms.length > 0 && platforms.every((p) => report[p.key]?.ready);

    return { report, canPublish };
  }, [body, attachments, platforms]);
}
