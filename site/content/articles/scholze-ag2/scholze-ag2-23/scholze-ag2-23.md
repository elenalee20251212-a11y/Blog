---
title: "代数几何 II 23：左导出函子与 Tor"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-23
category: mathematics/algebraic-geometry/scholze-ag2
order: 23
---

# 23. 左导出函子与 Tor

今天主要是习题讨论课，Peter 回答了各种问题，其中一个问题是：

由于 $\mathcal O_X$-模范畴没有足够多投射对象，我们如何定义左导出函子？

答案是：用一般的同调代数工具无法做到；不过存在一些例外。

**引理 23.1**：设 $(X,\mathcal O_X)$ 是一个环化空间。对任意 $\mathcal O_X$-模 $M$，存在一个平坦的 $\mathcal O_X$-模 $\widetilde M$ 以及满射
$$
\widetilde M\twoheadrightarrow M。
$$

*证明*：考虑 $\mathcal O_X$-模及其映射
$$
\widetilde M=\bigoplus_{\substack{j_U:U\to X\\s\in M(U)}}j_{U!}\mathcal O_U\longrightarrow M。
$$
由构造，这显然是满射。平坦的 $\mathcal O_X$-模的直和仍然平坦，因此只需证明 $j_{U!}\mathcal O_U$ 是平坦的。

对任意 $\mathcal O_X$-模 $N$，有同构
$$
j_{U!}(N|_U)\simeq N\otimes_{\mathcal O_X}j_{U!}\mathcal O_U，
$$
这可以在茎上检验。上式左边关于 $N$ 显然是正合的，因为 $j_{U!}$ 是正合函子。因此 $j_{U!}\mathcal O_U$ 是平坦的。 $\square$

现在，对 $\mathcal O_X$-模 $M,N$，可以在任意一个变量中取平坦分解来定义
$$
\operatorname{Tor}^{\mathcal O_X}_i(M,N)。
$$
这是可行的，因为当 $M$ 平坦时，$i>0$ 有
$$
\operatorname{Tor}^{\mathcal O_X}_i(M,N)=0。
$$
这一点并不显然，其依据来自下面的引理。

**引理 23.2**：考虑 $\mathcal O_X$-模的正合列
$$
\cdots\longrightarrow M_{-2}\longrightarrow M_{-1}\longrightarrow M_0\longrightarrow0。
$$
则对所有 $\mathcal O_X$-模 $N$，下列序列正合：
$$
\cdots\longrightarrow M_{-2}\otimes_{\mathcal O_X}N\longrightarrow M_{-1}\otimes_{\mathcal O_X}N\longrightarrow M_0\otimes_{\mathcal O_X}N\longrightarrow0。
$$

所提出的证明本质上是引理 16.3 的层化版本；在这里不必关心 $\operatorname{Tor}^{\mathcal O_X}_i$ 是否良定义，即是否与平坦分解的选择无关。

注意 $\operatorname{Tor}^{\mathcal O_X}_i$ 这个名称是恰当的：如果 $X=\operatorname{Spec}A$，那么 $M$ 是平坦的 $A$-模，当且仅当 $\widetilde M$ 是平坦的 $\mathcal O_X$-模，即
$$
\operatorname{Tor}_i^A(M,N)\simeq\operatorname{Tor}^{\mathcal O_X}_i(\widetilde M,N)。
$$
