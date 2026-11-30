---
title: "代数几何 II：习题 4"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-04
category: mathematics/algebraic-geometry/scholze-ag2
order: 27
---

# 习题 4

对于一个环 $A$，置
$$
A[\varepsilon]:=A[t]/t^2。
$$

**题目 1（4 分）**：设 $A\to B\to C$ 是环映射。

1. 证明存在一个 $C$-模正合列
   $$
   C\otimes_B\Omega^1_{B/A}\longrightarrow\Omega^1_{C/A}\longrightarrow\Omega^1_{C/B}\longrightarrow0。
   $$

2. 假设 $B\to C$ 是满射，核为 $I:=\ker(B\to C)$。证明存在如下 $C$-模正合列：
   $$
   C\otimes_BI\simeq I/I^2\xrightarrow{\alpha}C\otimes_B\Omega^1_{B/A}\longrightarrow\Omega^1_{C/A}\longrightarrow0，
   $$
   其中对 $g\in I$，$\alpha(g):=dg$。

**题目 2（4 分）**：计算下列情形中的 $\Omega^1_{B/A}$。

1. $B=A[X]/(f(X))$，其中 $f(X)\in A[X]$ 是一个多项式；
2. $B=\mathbb Z[i]$，$A=\mathbb Z$；
3. $B=k[x,y]/(y^2-x^3-x)$，$A=k$，且 $k$ 的特征不为 $2$；
4. $B=k[x,y]/(xy)$，$A=k$。

**提示**：使用习题 2(ii)。

**题目 3（4 分）**：设 $A$ 是一个完美的 $\mathbb F_p$-代数，即 $A$ 的 Frobenius
$$
\operatorname{Fr}_A:A\longrightarrow A,\qquad x\longmapsto x^p
$$
是双射。证明
$$
\operatorname{Spec}(A)\longrightarrow\operatorname{Spec}(\mathbb F_p)
$$
是形式 étale 的。

**提示**：如果 $R$ 是特征为 $p$ 的环，$I\subseteq R$ 是满足 $I^2=0$ 的理想，且 $R_0=R/I$，那么对 $x\in R$，元素 $x^p$ 只依赖于 $x$ 在 $R_0$ 中的像 $x_0$。

**题目 4（4 分）**：设 $X\to S$ 是概形的一个态射。定义一个函子，即 $X/S$ 的“切丛” $T_{X/S}$：把 $S$ 上的仿射概形 $\operatorname{Spec}(A)$ 送到集合 $X(A[\varepsilon])$。证明 $T_{X/S}$ 可表为相对谱
$$
\operatorname{Spec}_X\bigl(\operatorname{Sym}^{\bullet}(\Omega^1_{X/S})\bigr)。
$$

**提示**：注意存在自然映射
$$
X(A[\varepsilon])\longrightarrow X(A)。
$$
利用它把问题归约到 $X=\operatorname{Spec}(R)$ 且 $S$ 仿射的情形。

提交时间：2017 年 5 月 15 日（星期一）。
