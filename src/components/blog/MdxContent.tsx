import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxOptions } from "@/lib/mdx";

const components = {
  pre: (props: React.ComponentProps<"pre">) => (
    <pre
      className="overflow-x-auto rounded-lg border border-border bg-background-surface p-4"
      {...props}
    />
  ),
  a: ({
    href,
    children,
    ...props
  }: React.ComponentProps<"a">) => (
    <a
      href={href}
      className="text-accent-cyan hover:underline"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  ),
  code: (props: React.ComponentProps<"code">) => {
    const isInline = !props.className;
    if (isInline) {
      return (
        <code
          className="rounded bg-background-elevated px-1.5 py-0.5 font-mono text-sm text-accent-green"
          {...props}
        />
      );
    }
    return <code {...props} />;
  },
};

export function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      options={{ mdxOptions: mdxOptions as never }}
      components={components}
    />
  );
}
