import { type JSX } from "react";
import { type KitL10n } from "./kit-l10n.js";
/**
 * The words a year in review draws itself, around the data: the cover, each
 * slide's title, chart and panel labels, the share slide and the recap cards.
 * A Page written in another language gives them in `meta.labels`; any label it
 * leaves out, or whose `{placeholders}` differ from these, is drawn as here.
 * A `\n` marks where a wide layout breaks the line.
 */
export declare const YEAR_IN_REVIEW_LABELS: {
    readonly coverGreeting: "Hi {first},";
    readonly coverYear: "here’s your {year}.";
    readonly coverYearAtWork: "here’s your {year}\nat work.";
    readonly coverLeadWork: "Your biggest launches and busiest threads\nfrom the past year.";
    readonly coverLeadWorkBots: "Your biggest launches, busiest threads, and\nfavorite bots from the past year.";
    readonly coverLeadLife: "Your biggest moments and busiest days\nfrom the past year.";
    readonly coverLeadLifeBots: "Your biggest moments, busiest days, and\nfavorite bots from the past year.";
    readonly start: "Start";
    readonly next: "Next";
    readonly period: "Period";
    readonly connected: "Connected";
    readonly titleHighlights: "Year at a glance";
    readonly titleAchievements: "Top achievements";
    readonly titleRhythm: "Your rhythm";
    readonly titleTeammates: "Top teammates";
    readonly titleChannels: "Top channels";
    readonly titlePersona: "Persona & kudos";
    readonly titleExpressions: "Emojis, phrases & awards";
    readonly titleProjects: "Project highlights";
    readonly titleGrokBot: "Grok Bot highlight";
    readonly titleBotsToTry: "Two Bots to try";
    readonly titleUpNext: "Up next";
    readonly titleShare: "Shareable recap card";
    readonly alsoThisYear: "Also this year";
    readonly byDay: "By day";
    readonly byHour: "By hour";
    readonly byMonth: "By month";
    readonly topTeammate: "Top teammate";
    readonly mostFrequent: "Most frequent";
    readonly teammates: "Teammates";
    readonly unitWith: "{unit} with {name}";
    readonly unitPlural: "{unit}s";
    readonly mostActive: "Most active";
    readonly messageIn: "Message in {channel}";
    readonly messagesIn: "Messages in {channel}";
    readonly messages: "Messages";
    readonly whatYourTeamSaid: "What your team said";
    readonly mostUsedEmoji: "Most used emoji";
    readonly mostUsed: "Most used";
    readonly mostUsedPhrases: "Most used phrases";
    readonly times: "Times";
    readonly emojiUsed: "Emoji used";
    readonly emojisUsed: "Emojis used";
    readonly awards: "Awards";
    readonly when: "When";
    readonly link: "Link";
    readonly goals: "Goals";
    readonly newWaysForBots: "New ways to put them to work";
    readonly yourRoster: "Your roster";
    readonly botsOnYourTeam: "Bots on your team";
    readonly promptsToKeepGoing: "Prompts to keep going";
    readonly pastePrompts: "Paste into chat and your Bots take it from there.";
    readonly moreBots: "{n} more";
    readonly shareCard: "Your shareable recap card.";
    readonly shareCards: "Your shareable recap cards.";
    readonly formatSquare: "Square";
    readonly formatPost: "Post";
    readonly download: "Download";
    readonly saved: "Saved";
    readonly saveCueMouse: "Right-click the image to save it.";
    readonly saveCueTouch: "Press and hold the image to save it.";
    readonly shareImage: "Share image";
    readonly done: "Done";
    readonly shareNoteSlack: "Caption copied: download the card, then paste both into Slack.";
    readonly shareNoteSlackFailed: "The caption couldn't be copied here. Download the card and post it in Slack.";
    readonly shareNotePost: "Caption copied too: download the card and add it to your post.";
    readonly shareNotePostPlain: "Download the card and add it to your post.";
    readonly marketplaceLead: "To learn more about this or other Grok Bot use cases, visit";
    readonly recapName: "{first}'s {year} Wrapped";
    readonly personaWork: "Work persona";
    readonly personaYear: "{year} persona";
    readonly personaPillWork: "Work Persona";
    readonly personaPillYear: "{year} Persona";
    readonly highlightsHeading: "Highlights\nfrom the year";
    readonly accomplishmentsHeading: "Top accomplishments this year";
};
export type YearInReviewLabelId = keyof typeof YEAR_IN_REVIEW_LABELS;
/** Labels in the Page's own language, every id given; see `YEAR_IN_REVIEW_LABELS` for each id's English. */
export type YearInReviewLabels = Record<YearInReviewLabelId, string>;
/** Where one card's figures came from, and how they were counted. */
export interface YearInReviewSourceNote {
    label: string;
    detail: string;
    estimate?: boolean;
}
/** A source that fed this year in review. `id` drives behaviour: only `"slack"` shows Top channels and the share to Slack. */
export interface YearInReviewSource {
    id: "slack" | "notion" | "confluence" | "jira" | "gmail" | "calendar" | "drive" | "linear" | "github" | "figma" | "salesforce" | "grokbot" | (string & {});
    label: string;
    detail?: string;
}
/** One figure, as it should read, and the thing it counts. */
export interface YearInReviewStat {
    value: string;
    label: string;
}
/** One bar of a chart. */
export interface YearInReviewCount {
    label: string;
    n: number;
}
/**
 * A Bot's real avatar, copied from its profile, never made up: `shape` is the
 * avatar shape ("cloud", "hex", "star"…) and `color` its colour, a palette
 * name ("cyan", "black", "gray"…) or hex ("#00C972"). `image` is an uploaded
 * picture, embedded as a small square `data:image/png|jpeg|webp|gif;base64,…`
 * URI (a Page paints no remote image); it wins over shape and colour. Leave
 * the avatar, or any field of it, out when unknown: the Bot then gets the
 * next available look.
 */
export interface YearInReviewBotAvatar {
    shape?: string;
    color?: string;
    image?: string;
}
/** A Bot by name, or by name with its real avatar. */
export type YearInReviewBot = string | {
    name: string;
    avatar?: YearInReviewBotAvatar;
};
/**
 * A recap card row: a label on the left; on the right its value, then any
 * bullet points and teammate Bots, all at one size. A card whose rows are all
 * plain keeps each value on the right of its label.
 */
export interface YearInReviewShareRow {
    label: string;
    value?: string;
    points?: string[];
    bots?: YearInReviewBot[];
}
/**
 * A role stat on the recap card: a verified count of what the person shipped
 * this year, picked from their role and the tools they connected, such as
 * `{ label: "PRs merged", value: "412" }`. Never money, a company's own
 * numbers, or a hiring or headcount figure.
 */
export interface YearInReviewShareStat {
    label: string;
    value: string;
}
/** The icon on an award. */
export type YearInReviewAwardIcon = "stamp" | "bolt" | "check" | "star" | "chat" | "spark" | "moon" | "code";
/**
 * Everything a year in review shows. `meta`, `cover` and `upNext` are
 * required; every other card is left out when its data is missing or empty,
 * so never fill one with a placeholder, a zero or a guess.
 */
export interface YearInReviewData {
    /** Who, when, and which sources were read. */
    meta: {
        name: string;
        firstName?: string;
        role?: string;
        year: number;
        /** The reader's local zone, e.g. "EST". Every time in this data is already in it; it is never shown as a suffix. */
        timezone?: string;
        /** The dates covered, e.g. "Jan 1 – Nov 30, 2026". */
        windowLabel: string;
        windowNote?: string;
        connected: YearInReviewSource[];
        notConnected?: string[];
        /** Seeds this person's own arrangement of colours and bots instead of `name` and `year`. */
        colorSeed?: string;
        /** The deck's own words in the Page's language, by id; a label left out is drawn in English. */
        labels?: YearInReviewLabels;
    };
    /** Card 1, "Year at a glance": a 3 to 9 word `hook` over one figure. */
    cover: {
        hook: string;
        heroValue: string;
        heroLabel: string;
        /** Up to two lines under the figure. */
        supporting: string[];
        sources?: YearInReviewSourceNote[];
    };
    /** Up to three things they did, each with a short verified figure or date as its `metric`. */
    achievements?: {
        headline: string;
        observation?: string;
        items: {
            title: string;
            detail: string;
            metric?: string;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** When things happened. Any subset of the signals; each chart shows only if present. */
    rhythm?: {
        headline: string;
        /** The one superlative, e.g. the peak hour. */
        reveal?: YearInReviewStat;
        observation?: string;
        /** Mon to Sun, shown as "By day"; include days with 0. */
        weekdays?: YearInReviewCount[];
        /** Local-time hours spelled out like "1 PM" ("12 PM" noon, "12 AM" midnight), with no zone suffix. */
        hours?: YearInReviewCount[];
        /** Complete months only: leave a partial last month out. */
        months?: YearInReviewCount[];
        facts?: YearInReviewStat[];
        /** The bar each chart marks; the tallest when unset. */
        highlight?: {
            weekday?: string;
            hour?: string;
            month?: string;
        };
        sources?: YearInReviewSourceNote[];
    } | null;
    /** The one to five people they worked with most, with a count each. */
    teammates?: {
        headline: string;
        observation?: string;
        people: {
            name: string;
            count: number;
            unit?: string;
            note?: string;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** Their one to five busiest channels. Shown only when `meta.connected` has Slack. */
    channels?: {
        headline: string;
        observation?: string;
        items: {
            name: string;
            count: number;
            note?: string;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** The persona card; the kudos beside it show only when there are any. */
    persona?: {
        headline: string;
        title: string;
        tagline: string;
        /** Picks the persona's bot. */
        glyph?: "launch" | "build" | "connect" | "focus" | "spark";
        stats: YearInReviewStat[];
        disclaimer?: string;
        /** Up to four, verbatim, from places anyone on their team can read. */
        kudos?: {
            quote: string;
            who: string;
            where: string;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** Up to 5 emoji, 6 phrases and 3 awards; shown when any of them has items. */
    expressions?: {
        headline: string;
        observation?: string;
        emojis?: {
            emoji: string;
            count: number;
        }[];
        phrases?: {
            text: string;
            count: number;
        }[];
        awards?: {
            title: string;
            detail: string;
            icon?: YearInReviewAwardIcon;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /**
     * One or two projects. Each card shows `kind` (the category, such as
     * "Landing page"; no dates), `title`, `detail` (one sentence) and `meta`
     * (the date or date range). `style` picks the object the card is drawn as;
     * `url` only labels a browser frame.
     */
    projects?: {
        headline: string;
        observation?: string;
        items: {
            kind: string;
            title: string;
            detail: string;
            meta?: string;
            url?: string;
            style?: "browser" | "ticket" | "doc";
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** Their Bots, and up to three new ways to put them to work. Shown with `suggestions` or a `reveal`. */
    grokBot?: {
        headline: string;
        reveal?: YearInReviewStat;
        observation?: string;
        bots?: YearInReviewBot[];
        suggestions: {
            title: string;
            detail: string;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** Two Bots worth trying, one sentence each. Shown only with two. */
    botsToTry?: {
        headline: string;
        /** `url` is the Bot's directory page; the card links to it when set. Leave it out rather than guess. */
        bots: {
            name: string;
            pitch: string;
            initials?: string;
            url?: string;
            avatar?: YearInReviewBotAvatar;
        }[];
        sources?: YearInReviewSourceNote[];
    } | null;
    /** What comes next, then the recap card `share` fills on the last slide. */
    upNext: {
        headline: string;
        /** Up to five goals. */
        priorities?: string[];
        /** Introduces the two prompt cards as prompts to copy and paste into chat; never a yes or no question. */
        closingPrompt: string;
        prompts: {
            gamePlan: {
                title: string;
                prompt: string;
            };
            deck: {
                title: string;
                prompt: string;
            };
        };
        share: {
            /** The persona's title, as on the persona card. */
            persona: string;
            /** The small line over the persona on the recap card. Unset, it reads "Work persona" for a year with teammates, channels or kudos, and "2026 persona", with the year, for any other. */
            label?: string;
            /**
             * Two plain sentences on what this persona does and how they work, shown
             * under the title. Any of `personaDefinition`, `topWins` and `roleStats`
             * draws the recap card's own layout: the persona, this definition, the top
             * wins and the role stats, and none of `subtitle`, `tag` or `metrics`.
             */
            personaDefinition?: string;
            /** Up to 3 wins of the year, one short line each (about 48 characters). Fewer is fine; never pad. */
            topWins?: string[];
            /** Up to 3 role stats, verified counts only. Fewer is fine; never invent one. */
            roleStats?: YearInReviewShareStat[];
            /** One line under the persona, e.g. a role. Drawn only when none of the three fields above is set. */
            subtitle?: string;
            /** A short tag in a tinted pill, e.g. a team. Drawn only when none of the three fields above is set. */
            tag?: string;
            /** Older rows, drawn only when none of the three fields above is set: Square fits the first 3, Post 5. Nothing here may be private: the card is made to be posted. */
            metrics?: YearInReviewShareRow[];
            /** The words a share to X, LinkedIn or Slack starts with. */
            caption: string;
            /** No longer used. */
            fileSlug?: string;
        };
        sources?: YearInReviewSourceNote[];
    };
}
export interface YearInReviewProps {
    data: YearInReviewData;
}
/**
 * NOT AVAILABLE unless your instructions name `YearInReview`. A person's year
 * in review as one page: a cover, then one card for each part the data has
 * something for, stepped through by the reader, and a recap card to share at
 * the end. Write it as the page's whole body with the year as `data`; it lays
 * itself out and brings its own look, so give it no `Page`, `Section` or
 * styling. A card whose data is missing is left out by the page itself.
 *
 * @kitUnlisted Only a host whose instructions lay out a year in review teaches it.
 */
export declare function YearInReview(props: YearInReviewProps): JSX.Element;
