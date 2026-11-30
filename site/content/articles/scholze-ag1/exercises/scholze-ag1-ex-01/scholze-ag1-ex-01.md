---
title: "代数几何 I：习题单 1"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-01
category: mathematics/algebraic-geometry/scholze-ag1
order: 30
---

# 习题单 1（2016-10-25 交）

令 $k$ 是一个代数闭域，并将带有 Zariski 拓扑的仿射 $n$-空间记为 $\mathbb{A}^n(k)=k^n$。

**习题 1（4 分）**：

1. 令 $Z\subseteq\mathbb{A}^n(k)$ 是一个有限集。证明 $Z$ 在 $\mathbb{A}^n(k)$ 中是 Zariski 闭的。
2. 证明 $\mathbb{A}^2(k)$ 上的 Zariski 拓扑不是 $\mathbb{A}^1(k)\times\mathbb{A}^1(k)$ 上的积拓扑。

**习题 2（4 分）**：不使用 Nullstellensatz，证明每个非恒定多项式 $f\in k[X_1,\ldots,X_n]$ 在 $\mathbb{A}^n(k)$ 中都有一个零点。

**习题 3（4 分）**：令 $X\subseteq\mathbb{A}^n(k)$ 是一个仿射代数集，并令

$$
I(X):=\{f\in k[X_1,\ldots,X_n]\mid f(x_1,\ldots,x_n)=0\text{ 对所有 }x=(x_1,\ldots,x_n)\in X\}。
$$

令坐标环

$$
A:=\mathcal{O}(X)=k[X_1,\ldots,X_n]/I(X)。
$$

令 $f\in A$ 为任意元素。证明

$$
D(f):=\{x=(x_1,\ldots,x_n)\in X\mid f(x_1,\ldots,x_n)\neq0\}
$$

在 $X$ 中是开集。证明

$$
D(f)\subseteq\mathbb{A}^{n+1}(k)，\qquad x\longmapsto(x_1,\ldots,x_n,f(x_1,\ldots,x_n)^{-1})
$$

仍然是一个仿射代数集，并且其坐标环为局部化 $A[f^{-1}]$。

**习题 4（4 分）**：将 $k$ 上的 $2\times2$ 矩阵空间 $M_{2,2}(k)$ 与带坐标 $a,b,c,d$ 的 $\mathbb{A}^4(k)$ 认同。定义理想

$$
\mathfrak{a}:=(a^2+bc,d^2+bc,(a+d)b,(a+d)c)\subseteq k[a,b,c,d]，
$$

$$
\mathfrak{b}:=(ad-bc,a+d)\subseteq k[a,b,c,d]，
$$

并分别将它们的零点集记为 $V(\mathfrak{a})$ 与 $V(\mathfrak{b})$。证明

$$
X:=V(\mathfrak{a})=V(\mathfrak{b})=\{A\in M_{2,2}(k)\mid A\text{ 是幂零的}\}，
$$

即矩阵

$$
A=\begin{pmatrix}a&b\\c&d\end{pmatrix}
$$

是幂零的，当且仅当 $A^2=0$，当且仅当它的行列式与迹都为零。此外，证明

$$
\sqrt{\mathfrak{a}}=\mathfrak{b}，\qquad\mathfrak{a}\neq\mathfrak{b}。
$$

这个仿射代数集 $X$ 称为幂零锥。

