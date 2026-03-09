import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import type { Options } from "rehype-pretty-code";

const rehypePrettyCodeOptions: Options = {
  theme: "one-dark-pro",
  keepBackground: false,
  defaultLang: "plaintext",
};

export const mdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions] as never],
};
