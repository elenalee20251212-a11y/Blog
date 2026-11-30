---
title: "代数几何 II：习题 10"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-10
category: mathematics/algebraic-geometry/scholze-ag2
order: 33
---

# 习题 10

**题目 1（4 分）**：设 $k$ 是一个域，$j:\mathbb A_k^2\setminus\{0\}\to\mathbb A_k^2$ 是自然的开浸入。对 $i\ge0$，计算
$$
R^ij_*\mathcal O_{\mathbb A_k^2\setminus\{0\}}。
$$

**题目 2（4 分）**：设 $k$ 是一个域，$X$ 是 $k$ 上的紧合概形。对 $X$ 上的相干层 $F$，定义 Euler 示性数
$$
\chi(X,F):=\sum_{i=0}^{\infty}(-1)^i\dim_kH^i(X,F)。
$$

1. 设
   $$
   0\longrightarrow F'\longrightarrow F\longrightarrow F''\longrightarrow0
   $$
   是短正合列。证明
   $$
   \chi(X,F')=\chi(X,F)+\chi(X,F'')。
   $$
2. 证明对 $d\in\mathbb Z$，
   $$
   \chi(\mathbb P_k^n,\mathcal O_{\mathbb P_k^n}(d))
   =\binom{n+d}{n}:=\prod_{i=1}^n\frac{d+i}{i}。
   $$
3. 假设 $X$ 是几何整的，并且
   $$
   X=V(f)\subseteq\mathbb P_k^2
   $$
   ，其中 $0\ne f\in H^0(\mathbb P_k^2,\mathcal O_{\mathbb P_k^2}(d))$，$d>0$。证明
   $$
   \dim_kH^1(X,\mathcal O_X)=\frac{(d-1)(d-2)}{2}。
   $$

**题目 3（4 分）**：设 $k$ 是一个域，$X$ 是 $k$ 上的几何整紧合曲线。假设 $X$ 是 $\mathbb P_k^3$ 中的完全交，即
$$
X=V(f_1,f_2)，
$$
其中 $f_i\in H^0(\mathbb P_k^3,\mathcal O_{\mathbb P_k^3}(d_i))$，并且乘法映射
$$
\mathcal O_{V(f_2)}\xrightarrow{f_1}\mathcal O_{V(f_2)}\otimes_{\mathcal O_{\mathbb P_k^3}}\mathcal O_{\mathbb P_k^3}(d_1)
$$
是单射。

2. 证明下面的序列正合：
   $$
   0\longrightarrow\mathcal O_{\mathbb P_k^3}(-d_1-d_2)\xrightarrow{(f_2,-f_1)}\mathcal O_{\mathbb P_k^3}(-d_1)\oplus\mathcal O_{\mathbb P_k^3}(-d_2)\xrightarrow{(f_1,f_2)}\mathcal O_{\mathbb P_k^3}\longrightarrow\mathcal O_X\longrightarrow0。
   $$
3. 证明
   $$
   \dim_kH^1(X,\mathcal O_X)
   =\binom{3-d_1}{3}+\binom{3-d_2}{3}-\binom{3-d_1-d_2}{3}，
   $$
   并推出存在不能嵌入平面 $\mathbb P_k^2$ 的紧合曲线。

**题目 4（4 分）**：设 $k$ 是代数闭域，$X$ 是 $k$ 上连通的紧合光滑曲线。回忆，对 $x\in X(k)$，线丛 $\mathcal O_X(x)$ 定义为闭子概形 $\{x\}\subseteq X$ 的理想层
$$
\mathcal O_X(-x)\subseteq\mathcal O_X
$$
的对偶。证明下列条件等价：

1. $X\simeq\mathbb P_k^1$；
2. $H^1(X,\mathcal O_X)=0$；
3. 对所有闭点 $x,y\in X(k)$，有 $\mathcal O_X(x)\simeq\mathcal O_X(y)$；
4. 存在两个不同的闭点 $x,y\in X(k)$，使得 $\mathcal O_X(x)\simeq\mathcal O_X(y)$。

提示：对于“2 蕴含 3”，证明对每个 $x\in X(k)$ 都有 $H^1(X,\mathcal O_X(-x))=0$，然后使用正合列
$$
0\longrightarrow\mathcal O_X(-y)\longrightarrow\mathcal O_X(x)\otimes\mathcal O_X(-y)\longrightarrow k(x)\longrightarrow0。
$$
对于“4 蕴含 1”，找出两个生成截面 $s_1,s_2\in H^0(X,\mathcal O_X(x))$，并证明相应的映射
$$
X\xrightarrow{(s_1,s_2)}\mathbb P_k^1
$$
是同构。

提交时间：2017 年 7 月 3 日（星期一）。
