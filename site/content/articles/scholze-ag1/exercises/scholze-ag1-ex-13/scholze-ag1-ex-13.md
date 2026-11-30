---
title: "代数几何 I：习题单 13"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-13
category: mathematics/algebraic-geometry/scholze-ag1
order: 42
---

# 习题单 13（2017-01-31 交）

**习题 1**：令 $k$ 是一个域，令 $X$ 是定义在 $k$ 上的曲线（特别地，$X$ 是整的）。证明 $X$ 在 $k$ 上紧合，当且仅当它的规范化 $\widetilde{X}$ 在 $k$ 上紧合。

**习题 2**：令 $k$ 是一个域，令 $X$ 是定义在 $k$ 上的曲线。证明 $X$ 含有一个稠密开子集 $U$，使得 $U$ 是正规的。

**习题 3**：令 $X\subseteq\mathbb{A}^2_{\mathbb{Z}}$ 由方程

$$
y^2=f(x)，\qquad f(x)=x^3-10x^2-75x\in\mathbb{Z}[x]
$$

定义。对每个点 $y\in\operatorname{Spec}(\mathbb{Z})$，确定

$$
X\times_{\operatorname{Spec}(\mathbb{Z})}\operatorname{Spec}(k(y))
$$

中的正规点以及奇异的 $k(y)$-有理点。

提示：分解 $f$。此外，对 $k(y)$ 作基变换。

**习题 4**：令 $k$ 是特征不为 $2$ 的代数闭域，令 $Y\subseteq\mathbb{A}^2_k$ 由多项式

$$
f(x,y):=y^2-x^3+x
$$

定义。

1. 证明 $Y$ 的每个 $k$-有理点都是光滑的。推出

   $$
   A:=k[x,y]/(f)
   $$

   是正规整环。
2. 令 $R:=k[x]\subseteq A$。证明 $R$ 是多项式环且 $A$ 在 $R$ 上整。
3. 证明存在一个自同构 $\sigma:A\to A$，它将 $y$ 送到 $-y$，但固定 $x$。
4. 对 $a\in A$，令

   $$
   N(a):=a\sigma(a)。
   $$

   证明 $N(a)\in R$ 且 $N$ 是乘法的。
5. 证明

   $$
   A^{\times}=k^{\times}
   $$

   且 $y,x$ 是 $A$ 中的不可约元素。推出 $A$ 不是唯一分解环，并且 $Y$ 不同构于 $\mathbb{A}^1_k$。

