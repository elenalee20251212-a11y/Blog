---
title: "代数几何 II：习题 3"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-03
category: mathematics/algebraic-geometry/scholze-ag2
order: 26
---

# 习题 3

**题目 1（4 分）**：设 $A$ 为一个环，$B$ 为忠实平坦的 $A$-代数，$M$ 为一个 $A$-模。回忆讲义中的正合列
$$
0\longrightarrow M\longrightarrow M\otimes_A B\longrightarrow M\otimes_A B\otimes_A B。
$$

1. 利用这个正合列重新证明，赋值
   $$
   D(f)\longmapsto M\otimes_A A[1/f]
   $$
   在 $\operatorname{Spec}(A)$ 上定义了一个层。

2. 设 $f_1,\ldots,f_n\in A$ 生成 $A$ 的单位理想，并令
   $$
   B:=\prod_{i=1}^nA[1/f_i]。
   $$
   证明 $B$ 在 $A$ 上忠实平坦，并将 $B/A$ 的下降数据与代数几何 I 讲义中定义的粘合数据（参见讲义中的引理 10.10）对应起来。

**题目 2（4 分）**：设 $K$ 为一个域，$L/K$ 为有限 Galois 扩张，群为 $G$。

1. 证明态射
   $$
   \operatorname{Spec}(L)\times G\cong\coprod_{g\in G}\operatorname{Spec}(L)\longrightarrow\operatorname{Spec}(L)\times_{\operatorname{Spec}(K)}\operatorname{Spec}(L)，
   $$
   $$
   (x,g)\longmapsto(x,x^g)
   $$
   是同构。

2. 证明 Hilbert 90：把一个 $K$-向量空间 $V$ 送到 $L\otimes_KV$，给出范畴等价
   $$
   \{K\text{-向量空间}\}\longrightarrow\{\text{带有半线性 }G\text{-作用的 }L\text{-向量空间}\}。
   $$
   $L$-向量空间 $W$ 上的 $G$-作用称为半线性的，如果对所有 $g\in G$、$l\in L$ 和 $w\in W$ 都有
   $$
   g(lw)=g(l)g(w)。
   $$

   **提示**：把带有半线性 $G$-作用的 $L$-向量空间识别为 $\operatorname{Spec}(L)/\operatorname{Spec}(K)$ 的下降数据。

**题目 3（4 分）**：设 $A$ 为一个环，且 $A\to B$ 为忠实平坦态射。

1. 证明仿射概形的下降，即证明 $A$-代数范畴等价于如下 $B$-代数范畴：对象是一个 $B$-代数 $C$，连同一个同构
   $$
   C\otimes_{B,\iota_1}(B\otimes_A B)\cong C\otimes_{B,\iota_2}(B\otimes_A B)，
   $$
   并满足余循环条件。其中，对 $b\in B$，
   $$
   \iota_1(b)=b\otimes1，\qquad \iota_2(b)=1\otimes b。
   $$

2. 对概形 $S$，令 $\mathcal C(S)$ 表示 $S$ 的闭子概形集合。证明自然列
   $$
   \mathcal C(\operatorname{Spec}(A))\longrightarrow\mathcal C(\operatorname{Spec}(B))
   \rightrightarrows
   \mathcal C\bigl(\operatorname{Spec}(B)\times_{\operatorname{Spec}(A)}\operatorname{Spec}(B)\bigr)
   $$
   的正合性。

**题目 4（4 分）**：设 $A$ 为一个环，$I\subseteq A$ 为一个理想，$M$ 为一个 $A$-模。置
$$
\operatorname{gr}_I(M):=\bigoplus_{i=0}^{\infty}I^iM/I^{i+1}M。
$$

1. 假设 $M$ 在 $A$ 上平坦。证明典范映射
   $$
   \eta_{M,I}:\operatorname{gr}_I(A)\otimes_{A/I}M/IM\longrightarrow\operatorname{gr}_I(M),\qquad f\otimes m\longmapsto\overline{fm}
   $$
   是双射。

   **提示**：使用正合列
   $$
   0\longrightarrow I^n/I^{n+1}\longrightarrow A/I^{n+1}\longrightarrow A/I^n\longrightarrow0。
   $$

2. 令 $A=k[x,y]$、$B:=k[x',y']$，并定义 $f:A\to B$ 为 $x\mapsto x'y'$、$y\mapsto y'$。其中 $B$ 通过 $f$ 视为 $A$-模，且 $I=(x,y)$。计算映射 $\eta_{B,(x,y)}$ 的核。

3. 令 $A:=k[x]$、$B:=k[x,y]/(xy)$，并定义 $f:A\to B$ 为 $x\mapsto x$。其中 $B$ 通过 $f$ 视为 $A$-模，且 $I=(x)$。计算映射 $\eta_{B,(x)}$ 的核。

提交时间：2017 年 5 月 8 日（星期一）上课时。
