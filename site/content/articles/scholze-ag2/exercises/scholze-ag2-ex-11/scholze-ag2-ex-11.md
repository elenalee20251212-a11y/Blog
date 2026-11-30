---
title: "代数几何 II：习题 11"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-11
category: mathematics/algebraic-geometry/scholze-ag2
order: 34
---

# 习题 11

**题目 1（4 分）**：设 $A$ 是一个离散赋值环，剩余域为 $k$，分式域为 $K$。令
$$
s=\operatorname{Spec}(k),\qquad \eta=\operatorname{Spec}(K),\qquad S=\operatorname{Spec}(A)
$$
分别为 $S$ 的特殊点和一般点。设 $f:X\to S$ 是紧合光滑态射，其纤维 $X_s,X_\eta$ 都是亏格 $g\ge1$ 的不可约曲线。设 $\sigma_1,\sigma_2:\operatorname{Spec}(A)\to X$ 是 $f$ 的两个截面，并假设
$$
\sigma_1|_s=\sigma_2|_s，\qquad \sigma_1|_\eta\ne\sigma_2|_\eta。
$$
令 $\Gamma_i=\sigma_i(S)\subseteq X$ 为 $\sigma_i$ 的图，并定义线丛
$$
L=\mathcal O_X(\Gamma_1-\Gamma_2)。
$$

1. 证明底变换映射
   $$
   f_*L\otimes_AK\longrightarrow H^0(X_\eta,L_\eta)
   $$
   是同构，但底变换映射
   $$
   f_*L\otimes_Ak\longrightarrow H^0(X_s,L_s)
   $$
   不是同构。

   提示：使用习题单 10 的题目 4。

2. 构造一个 $A,X,\sigma_i$ 的例子。

   提示：将 $X$ 找在 $\mathbb P_A^2$ 中。

**题目 2（4 分）**：设
$$
X\xrightarrow{f}Y\xrightarrow{g}S
$$
是概形的态射，其中 $f$ 是理想层 $I\subseteq\mathcal O_Y$ 所定义的闭浸入，且 $g$ 与 $g\circ f$ 分别是相对维数为 $n$ 和 $m$ 的光滑态射。令
$$
\omega_{X/S}:=\bigwedge^n\Omega^1_{X/S},\qquad \omega_{Y/S}:=\bigwedge^m\Omega^1_{Y/S}
$$
为典范线丛。定义 $f$ 的法丛为
$$
N_{X/Y}:=f^*(I)^\vee=(I/I^2)^\vee。
$$
证明伴随公式
$$
\omega_{X/S}\simeq f^*(\omega_{Y/S})\otimes_{\mathcal O_X}\bigwedge^{m-n}N_{X/Y}。
$$

**题目 3（4 分）**：设 $k$ 是一个域，$X\subseteq\mathbb P_k^n$ 是射影、几何连通的光滑曲线，且
$$
\dim_kH^1(X,\mathcal O_X)=g\ge2。
$$
假设 $X$ 是完全交，即它是 $n-1$ 个多项式 $f_i\in H^0(\mathbb P_k^n,\mathcal O_{\mathbb P_k^n}(d_i))$ 的零点集。证明 $\Omega^1_{X/\operatorname{Spec}(k)}$ 是非常充足的。利用
$$
\dim_kH^0(X,\Omega^1_{X/k})=g
$$
（将在讲义中证明）推出 $X$ 的亏格 $g>2$。

提示：使用习题单 7 的题目 1、题目 2 中的伴随公式，以及习题单 10 的题目 3。

**题目 4（4 分）**：

1. 设 $A$ 是一个环，$C\in D(A)$ 是完美复形。证明函数
   $$
   \operatorname{Spec}(A)\longrightarrow\mathbb Z，\qquad p\longmapsto\sum_{i\in\mathbb Z}(-1)^i\dim_{k(p)}H^i(C\otimes_A^{\mathrm L}k(p))
   $$
   在 $\operatorname{Spec}(A)$ 上局部常值。
2. 设 $f:X\to S$ 是概形的紧合平坦态射。证明映射
   $$
   S\longrightarrow\mathbb Z，\qquad s\longmapsto\chi_a(X_s):=\sum_{i\ge0}(-1)^i\dim_{k(s)}H^i(X_s,\mathcal O_{X_s})
   $$
   是局部常值的，其中
   $$
   X_s=X\times_S\operatorname{Spec}k(s)。
   $$

提交时间：2017 年 7 月 10 日（星期一）。
