---
title: "代数几何 II：习题 6"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-06
category: mathematics/algebraic-geometry/scholze-ag2
order: 29
---

# 习题 6

**题目 1（4 分）**：设 $X$ 是概形。对线丛 $L\in\operatorname{Pic}(X)$，定义集合层
$$
\operatorname{Isom}(\mathcal O_X,L):\quad V\subseteq X\longmapsto\operatorname{Isom}(\mathcal O_V,L|_V)。
$$

1. 证明 $\operatorname{Isom}(\mathcal O_X,L)$ 是一个 $\mathcal O_X^\times$-扭子，其中 $\mathcal O_X^\times\subseteq \mathcal O_X$ 表示单位层。
2. 证明把 $L$ 送到 $\operatorname{Isom}(\mathcal O_X,L)$ 给出双射
   $$
   \operatorname{Pic}(X)\xrightarrow{\sim}H^1(X,\mathcal O_X^\times)。
   $$

**题目 2（4 分）**：设 $X$ 是拓扑空间，且
$$
1\longrightarrow N\longrightarrow G\longrightarrow Q\longrightarrow1
$$
是 $X$ 上群层的短正合列，即对每个 $x\in X$，映射 $G_x\to Q_x$ 满射且核为 $N_x$。证明存在自然短正合列（带基点集合）
$$
1\longrightarrow N(X)\longrightarrow G(X)\longrightarrow Q(X)\longrightarrow H^1(X,N)\longrightarrow H^1(X,G)\longrightarrow H^1(X,Q)。
$$

**题目 3（4 分）**：设 $f:Z\to S$、$g:X\to S$ 是概形的光滑态射，且 $i:Z\to X$ 是 $S$-上的闭浸入。证明对所有 $z\in Z$，存在 $i(z)$ 在 $X$ 中的一个邻域 $U\subseteq X$ 以及 $\mathcal O_X(U)$ 中的截面 $f_1,\ldots,f_n$，使得
$$
Z\cap U=V(f_1,\ldots,f_d)
$$
（其中 $d\leq n$），并且由下图给出的图是笛卡尔的，两个竖直映射都是 étale：
```tikz {embedFontCss=true}
\begin{tikzcd}
Z\cap U \arrow[r] \arrow[d,"{(\overline f_{d+1},\ldots,\overline f_n)}"'] & U \arrow[d,"{(f_1,\ldots,f_n)}"] \\
\mathbb A^{n-d}_S \arrow[r,"\alpha"'] & \mathbb A^n_S
\end{tikzcd}
```
其中
$$
\alpha((x_{d+1},\ldots,x_n))=(0,\ldots,0,x_{d+1},\ldots,x_n)。
$$

**提示**：令 $I$ 为 $Z$ 在 $X$ 中的理想层。证明
$$
0\longrightarrow I/I^2\longrightarrow i_*\Omega^1_{X/S}\longrightarrow\Omega^1_{Z/S}\longrightarrow0
$$
是向量丛的正合列，并在 $z$ 的某个邻域内选取 $f_1,\ldots,f_n\in \mathcal O_X$，使微分 $df_1,\ldots,df_n$ 构成 $i_*\Omega^1_{X/S}$ 的一个适配基。

**题目 4（4 分）**：设 $k$ 是代数闭域。证明每个有限 étale 态射 $f:X\to Y:=\mathbb P^1_k$ 都是平凡的，即 $X$ 同构于若干个 $Y$ 的不交并。

**提示**：考虑拟凝聚 $\mathcal O_Y$-代数
$$
A:=f_*(\mathcal O_X)
$$
及其乘法 $A\otimes_{\mathcal O_Y}A\to A$。使用代数几何 I 习题单 8 的习题 4，把 $A$ 写成
$$
A=\bigoplus_{i\geq0}A_i，\qquad A_i\simeq \mathcal O_Y(i)，\quad k_i\geq0。
$$
利用关于 $\mathcal O_Y(i)(Y)$ 的知识，证明 $i>0$ 时 $A_i$ 中每个元素都是幂零元。使用习题单 5 的习题 4 构造典范同构
$$
A_{-i}\simeq A_i，\qquad i\in\mathbb Z，
$$
并推出 $A=A_0$，即
$$
A\simeq \mathcal O_Y\otimes_kH^0(X,\mathcal O_X)，
$$
其中 $H^0(X,\mathcal O_X)$ 是有限维 étale $k$-代数。

提交时间：2017 年 5 月 29 日（星期一）。
