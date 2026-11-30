---
title: "代数几何 I：习题单 10"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-10
category: mathematics/algebraic-geometry/scholze-ag1
order: 39
---

# 习题单 10（2017-01-10 交）

**习题 1（4 分）**：令 $n,m\geq0$。证明（不使用结式的性质）存在多项式

$$
P_1,\ldots,P_t\in\mathbb{Z}[A_0,\ldots,A_n,B_0,\ldots,B_m]
$$

使得对所有代数闭域 $k$ 以及所有齐次多项式

$$
f=\sum_i a_iX^{n-i}Y^i，\qquad g=\sum_i b_iX^{m-i}Y^i
$$

其中 $a_i,b_j\in k$，存在 $(x,y)\in k^2\setminus\{(0,0)\}$ 使得 $f(x,y)=g(x,y)=0$，当且仅当

$$
P_1(a_0,\ldots,a_n,b_0,\ldots,b_m)=\cdots=P_t(a_0,\ldots,a_n,b_0,\ldots,b_m)=0。
$$

提示/备注：考察 $\mathbb{P}^1_{\mathbb{Z}}\times\mathbb{A}^{n+m+2}_{\mathbb{Z}}$ 中的一个适当闭子概形 $X$。使用结式甚至可以取 $t=1$，此时 $P_1$ 就是结式。

**习题 2（4 分）**：令 $A$ 是诺特正规整环，令 $U\subseteq X:=\operatorname{Spec}(A)$ 是一个开子集，并令补集 $Z:=X\setminus U$。假设对每个 $z\in Z$，局部环 $\mathcal{O}_{X,z}$ 的克鲁尔维数都满足 $\dim\mathcal{O}_{X,z}\geq2$。证明对 $X$ 上的每个向量丛 $\mathcal{E}$，映射

$$
\mathcal{E}(X)\longrightarrow\mathcal{E}(U)，\qquad s\longmapsto s|_U
$$

是同构。

提示：Görtz–Wedhorn《代数几何 I》中的命题 B.70。

**习题 3（4 分）**：令 $f:X\to S$ 是一个态射。$f$ 的概形意义下的像 $\operatorname{Im}(f)$ 定义为使 $f$ 分解通过包含映射 $Z\lhook\joinrel\longrightarrow S$ 的最小闭子概形 $Z\subseteq S$。

1. 证明 $f$ 的概形意义下的像 $\operatorname{Im}(f)$ 存在。如果 $f$ 是拟紧的，证明相应的拟凝聚理想由

   $$
   \mathcal{O}_S\longrightarrow f_*\mathcal{O}_X
   $$

   的核给出。
2. 令 $k$ 是一个域，令 $f\in k[x_1,\ldots,x_n]$ 是次数为 $m$ 的多项式。定义

   $$
   j:\mathbb{A}^n_k\longrightarrow\mathbb{P}^n_k，\qquad(x_1,\ldots,x_n)\longmapsto(1:x_1:\ldots:x_n)。
   $$

   证明态射

   $$
   V(f)\lhook\joinrel\longrightarrow\mathbb{A}^n_k\xrightarrow{j}\mathbb{P}^n_k
   $$

   的概形意义下的像由齐次化

   $$
   \widetilde{f}(x_0,\ldots,x_n):=x_0^m f(x_1/x_0,\ldots,x_n/x_0)\in\mathcal{O}_{\mathbb{P}^n_k}(m)(\mathbb{P}^n_k)
   $$

   定义。

**习题 4（4 分）**：令 $k$ 是一个域，并令

$$
0\longrightarrow\mathcal{F}_n\longrightarrow\mathcal{O}_{\mathbb{P}^n_k}^{\oplus(n+1)}\xrightarrow{(x_0,\ldots,x_n)}\mathcal{O}_{\mathbb{P}^n_k}(1)\longrightarrow0
$$

是射影空间 $\mathbb{P}^n_k$ 上的典范正合序列。证明 $\mathcal{F}_n$ 是线丛的直和，当且仅当 $n=1$。当 $n=1$ 时确定 $\mathcal{F}_n$，并证明上述序列不分裂。

