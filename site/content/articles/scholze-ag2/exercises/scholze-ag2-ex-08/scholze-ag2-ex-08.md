---
title: "代数几何 II：习题 8"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-08
category: mathematics/algebraic-geometry/scholze-ag2
order: 31
---

# 习题 8

**题目 1（4 分）**：设 $\mathcal A$ 是阿贝尔范畴，且有带正合行的交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
& A_1 \arrow[r,"\alpha_1"] \arrow[d,"d_1"] & A_2 \arrow[r,"\alpha_2"] \arrow[d,"d_2"] & A_3 \arrow[r] \arrow[d,"d_3"] & 0 \\
0 \arrow[r] & B_1 \arrow[r,"\beta_1"'] & B_2 \arrow[r,"\beta_2"'] & B_3 &
\end{tikzcd}
```
证明蛇引理，即存在自然正合列
$$
\ker(d_1)\longrightarrow\ker(d_2)\longrightarrow\ker(d_3)\xrightarrow{\delta}\operatorname{coker}(d_1)\longrightarrow\operatorname{coker}(d_2)\longrightarrow\operatorname{coker}(d_3)。
$$
并由此推出，$\mathcal A$ 中复形的短正合列诱导上同调的长正合列。

**提示**：为了构造 $\delta$，令 $K\subseteq A_2$ 为 $\alpha_2^{-1}(\ker(d_3))$。则 $d_2$ 经过某个映射 $d'_2:K\to B_1$ 因子分解。证明复合 $K\to B_1\to\operatorname{coker}(d_1)$ 经过
$$
K/\alpha_1(A_1)\simeq\ker(d_3)
$$
因子分解。

**题目 2（4 分）**：

1. 令 $\mathcal A=(\mathrm{Ab})$ 为阿贝尔群范畴。证明每个有上界复形 $A^\bullet\in C^-(\mathcal A)$ 都与其上同调群之和拟同构。

   **提示**：取 $A^\bullet$ 的一个投射分解，并使用自由模的子模仍是自由模这一事实。

2. 构造一个阿贝尔范畴 $\mathcal A$ 以及两个复形 $A^\bullet,B^\bullet\in C(\mathcal A)$，使它们在每个次数上的上同调都同构，但它们并不拟同构。

   **提示**：例如取 $\mathcal A$ 为 $R$-模范畴，其中 $R=k[x,y]$ 或 $R=k[x]/(x^2)$。

**题目 3（4 分）**：设 $\mathcal A$ 是阿贝尔范畴，$f:A^\bullet\to B^\bullet$ 是 $\mathcal A$ 中复形的一个映射。定义 $f$ 的映射锥 $C(f)$ 为
$$
C(f)^i:=B^i\oplus A^{i+1}，
$$
其微分为
$$
C(f)^i\longrightarrow C(f)^{i+1},\qquad (b,a)\longmapsto(d_{B^\bullet}(b)+f(a),-d_{A^\bullet}(a))。
$$

1. 证明存在短正合列
   $$
   0\longrightarrow B^\bullet\xrightarrow{\iota}C(f)\longrightarrow A^\bullet[1]\longrightarrow0，
   $$
   其中 $A^\bullet[1]$ 表示移位复形，满足
   $$
   (A^\bullet[1])^i=A^{i+1},\qquad d_{A^\bullet[1]}=-d_{A^\bullet}。
   $$
   证明相应的连接映射
   $$
   \delta:H^i(A^\bullet[1])=H^{i+1}(A^\bullet)\longrightarrow H^{i+1}(B^\bullet)
   $$
   由 $H^{i+1}(f)$ 给出。

2. 构造 $\iota\circ f$ 的典范零同伦 $h_0$。设 $g:B^\bullet\to C^\bullet$ 是另一个复形映射，$h$ 是复合 $g\circ f$ 的一个零同伦。构造一个典范复形映射
   $$
   k:C(f)\longrightarrow C^\bullet
   $$
   使得
   $$
   k\circ\iota=g，\qquad k\circ h_0=h。
   $$
