---
title: "代数几何 I：习题单 6"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-06
category: mathematics/algebraic-geometry/scholze-ag1
order: 35
---

# 习题单 6（2016-11-29 交）

**习题 1（4 分）**：

1. 令 $R$ 是一个局部环。证明集合 $\mathbb{P}^n_{\mathbb{Z}}(R)$ 与如下二元组的集合自然双射：$$(x_0,\ldots,x_n)，\qquad x_i\in R\text{ 且某个 }x_j\in R^{\times}，$$

   再对等价关系

   $$
   (x_0,\ldots,x_n)\sim(y_0,\ldots,y_n)\Longleftrightarrow\exists\alpha\in R^{\times}:x_i=\alpha y_i\text{ 对所有 }i。
   $$

   取商。
2. 令 $n,m\geq0$ 是两个整数。证明概形

   $$
   \mathbb{P}^n_{\mathbb{Z}}\times_{\operatorname{Spec}(\mathbb{Z})}\mathbb{P}^m_{\mathbb{Z}}
   $$

   与 $\mathbb{P}^{n+m}_{\mathbb{Z}}$ 同构，当且仅当 $n=0$ 或 $m=0$。

提示：对有限域 $k$，计算 $k$-值点的个数。

**习题 2（4 分）**：

1. 证明存在唯一的态射

   $$
   \sigma_{m,n}:\mathbb{P}^m_{\mathbb{Z}}\times_{\operatorname{Spec}(\mathbb{Z})}\mathbb{P}^n_{\mathbb{Z}}\longrightarrow\mathbb{P}^{mn+m+n}_{\mathbb{Z}}，
   $$

   称为 Segre 嵌入；它对每个环 $B$-值点诱导映射

   $$
   (B^{m+1}\twoheadrightarrow L，\ B^{n+1}\twoheadrightarrow L')\longmapsto\bigl(B^{mn+m+n+1}\cong B^{m+1}\otimes_BB^{n+1}\twoheadrightarrow L\otimes_BL'\bigr)。
   $$

2. 令 $B$ 是一个局部 $A$-代数。证明在习题 1 的双射下，

   $$
   \sigma_{m,n}\bigl((x_0,\ldots,x_m),(y_0,\ldots,y_n)\bigr)=(x_iy_j)_{i,j}。
   $$

**习题 3（4 分）**：令 $A$ 是一个环，$X=\operatorname{Spec}(A)$。

1. 证明 $A$-模序列 $M\to N\to P$ 是正合的，当且仅当相应的 $\mathcal{O}_X$-模序列

   $$
   \widetilde{M}\longrightarrow\widetilde{N}\longrightarrow\widetilde{P}
   $$

   是正合的。
2. 令 $x\in X$ 是一个点，令 $i:\{x\}\to X$ 是包含映射。证明，如果 $i_*(\mathcal{O}_{X,x})$ 是拟凝聚的，那么 $x$ 不具有非平凡的泛化。

**习题 4（4 分）**：若函子 $M\otimes_A-$ 是一个等价，则称环 $A$ 上的模 $M$ 是可逆的。若存在 $f_1,\ldots,f_n\in A$ 生成单位理想，并且 $M[f_i^{-1}]$ 是有限秩自由 $A[f_i^{-1}]$-模，则称模 $M$ 是有限局部自由的。

1. 证明若 $M$ 是可逆模，则 $M$ 是有限自由 $A$-模的一个直和因子。
2. 证明模 $M$ 是有限局部自由的，当且仅当它是平坦且有限表示的。
3. 证明模 $M$ 是可逆的，当且仅当它是秩为 $1$ 的局部自由模。

