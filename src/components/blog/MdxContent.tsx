import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxOptions } from "@/lib/mdx";
import { CacheDemo } from "./CacheDemo";
import { CodeBlock } from "./CodeBlock";

const components = { pre: CodeBlock, CacheDemo };

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} options={{ mdxOptions }} components={components} />;
}
