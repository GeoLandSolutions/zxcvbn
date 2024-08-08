//#region src/matching/support.d.ts
interface ISortable {
  i: number;
  j: number;
}
interface IMatch extends ISortable {
  token: string;
  pattern: "repeat" | "sequence" | "dictionary" | "regex" | "date" | "spatial" | "bruteforce";
  guesses?: number;
  guesses_log10?: number;
  [index: string]: unknown;
}
//#endregion
//#region src/matching/date_match.d.ts
interface IDateMatch extends IMatch {
  pattern: "date";
  separator: string;
  year: number;
  month: number;
  day: number;
  has_full_year?: boolean;
}
//#endregion
//#region src/matching/dictionary_match_core.d.ts
interface IDictionaryMatch extends IMatch {
  sub?: Record<string, string>;
  sub_display?: string;
  pattern: "dictionary";
  matched_word: string;
  reversed: boolean;
  rank: number;
  dictionary_name: string;
  l33t: boolean;
  base_guesses?: number;
  uppercase_variations?: number;
  l33t_variations?: number;
}
//#endregion
//#region src/matching/regex_match.d.ts
interface IRegexMatch extends IMatch {
  pattern: "regex";
  regex_name: string;
  regex_match: RegExpExecArray;
}
//#endregion
//#region src/matching/repeat_match.d.ts
interface IRepeatMatch extends IMatch {
  pattern: "repeat";
  base_token: string;
  base_guesses: number;
  base_matches: IMatch[];
  repeat_count: number;
}
//#endregion
//#region src/matching/sequence_match.d.ts
interface ISequenceMatch extends IMatch {
  pattern: "sequence";
  sequence_name: string;
  sequence_space: number;
  ascending: boolean;
}
//#endregion
//#region src/matching/spatial_match.d.ts
interface ISpatialMatch extends IMatch {
  pattern: "spatial";
  graph: string;
  turns: number;
  base_token?: string;
  regex_name?: string;
  shifted_count: number;
}
//#endregion
//#region src/matching/index.d.ts
interface IBruteForceMatch extends IMatch {
  pattern: "bruteforce";
}
type IAnyMatch = IRepeatMatch | IDictionaryMatch | ISpatialMatch | ISequenceMatch | IRegexMatch | IDateMatch | IBruteForceMatch;
//#endregion
//#region src/feedback.d.ts
interface IFeedbackItem {
  warning: string;
  suggestions: string[];
}
//#endregion
//#region src/time_estimates.d.ts
interface ICrackTimes {
  online_throttling_100_per_hour: number;
  online_no_throttling_10_per_second: number;
  offline_slow_hashing_1e4_per_second: number;
  offline_fast_hashing_1e10_per_second: number;
  [index: string]: number;
}
type ICrackTimesDisplay = { [P in keyof ICrackTimes]?: string };
interface IAttackTimes {
  crack_times_seconds: ICrackTimes;
  crack_times_display: ICrackTimesDisplay;
  score: number;
}
//#endregion
//#region src/index_async.d.ts
interface IZXCVBNResult extends IAttackTimes {
  sequence: IAnyMatch[];
  guesses: number;
  guesses_log10: number;
  password: string;
  score: number;
  calc_time: number;
  feedback: IFeedbackItem;
}
declare function zxcvbn(password: string, user_inputs?: (string | number | boolean)[]): Promise<IZXCVBNResult>;
//#endregion
export { IZXCVBNResult, zxcvbn as default };
//# sourceMappingURL=index.d.ts.map