---
title: "代数几何 I：习题单 3"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-03
category: mathematics/algebraic-geometry/scholze-ag1
order: 32
---

# 习题单 3（2016-11-08 交）

**习题 1（4 分）**：令 $k$ 是代数闭域，$I\subseteq k[X_1,\ldots,X_n]$ 是理想，并令

$$
A:=k[X_1,\ldots,X_n]/I，\qquad X:=\operatorname{Spec}(A)。
$$

令 $Y\subseteq\mathbb{A}^n(k)=k^n$ 是由理想 $I$ 定义的仿射代数集，令 $X_0\subseteq X$ 是 $X$ 中闭点的集合，并赋予子空间拓扑。

1. 证明 $Y$ 与 $X_0$ 同胚。
2. 证明映射

   $$
   \mathcal{O}_{\mathrm{op}}(X)\longrightarrow\mathcal{O}_{\mathrm{op}}(X_0)，\qquad U\longmapsto U\cap X_0
   $$

   是双射。推出 $\operatorname{Sh}(X)\simeq\operatorname{Sh}(X_0)$。
3. 令 $\mathcal{F}$ 是 $X$ 上的阿贝尔群层。假设对每个 $x\in X_0$，茎 $\mathcal{F}_x$ 都为零。证明 $\mathcal{F}=0$。

**习题 2（4 分）**：令 $X$ 是一个拓扑空间，$\mathcal{B}$ 是 $X$ 的一个拓扑基，并且对交集运算稳定。令 $\operatorname{Sh}_{\mathcal{B}}(X)$ 是讲义中定义的基上的层范畴。证明以下函子互为逆范畴等价：

$$
\operatorname{Sh}(X)\longrightarrow\operatorname{Sh}_{\mathcal{B}}(X)，\qquad(\mathcal{F}:\mathcal{O}_{\mathrm{op}}(X)\to\operatorname{Sets})\longmapsto(\mathcal{F}|_{\mathcal{B}^{\mathrm{op}}}:\mathcal{B}^{\mathrm{op}}\to\operatorname{Sets})，
$$

以及

$$
\operatorname{Sh}_{\mathcal{B}}(X)\longrightarrow\operatorname{Sh}(X)，\qquad\mathcal{F}\longmapsto\left(U\longmapsto\varprojlim_{V\subseteq U,\,V\in\mathcal{B}}\mathcal{F}(V)\right)。
$$

**习题 3（4 分）**：令 $A$ 是交换环，$X:=\operatorname{Spec}(A)$，令 $M$ 是一个 $A$-模。证明赋值

$$
D(f)\longmapsto M[f^{-1}]
$$

在 $X$ 的基

$$
\mathcal{B}:=\{D(f)\subseteq X\mid f\in A\}
$$

上定义了一个层。

提示：仿照讲义中 $M=A$ 的证明。

**习题 4（4 分）**：令 $X\subseteq\mathbb{C}$ 是一个开子集。

1. 证明将开集 $U\subseteq X$ 映到

   $$
   \mathcal{O}_X(U):=\{f:U\to\mathbb{C}\mid f\text{ 全纯}\}
   $$

   定义了 $X$ 上的一个层。
2. 对全纯函数 $f:U\to\mathbb{C}$，令 $f'$ 是其导数。证明 $f\mapsto f'$ 定义了层的满射态射 $D:\mathcal{O}_X\to\mathcal{O}_X$。给出一个开集 $X\subseteq\mathbb{C}$ 的例子，使得

   $$
   D:\mathcal{O}_X(X)\longrightarrow\mathcal{O}_X(X)
   $$

   不是满射。

