---
title: "代数几何 I：习题单 9"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-09
category: mathematics/algebraic-geometry/scholze-ag1
order: 38
---

# 习题单 9（2016-12-20 交）

**习题 1（4 分）**：令 $A$ 是一个诺特唯一分解环。证明 $\operatorname{Pic}(A)=0$。

提示：Görtz–Wedhorn《代数几何 I》中的命题 B.60、B.70、B.72 与备注 B.75 可能会有帮助。

**习题 2（4 分）**：令 $k$ 是一个域。证明通过 $1\mapsto\mathcal{O}_{\mathbb{P}^n_k}(1)$ 有

$$
\mathbb{Z}\cong\operatorname{Pic}(\mathbb{P}^n_k)。
$$

提示：使用习题 1。

**习题 3（4 分）**：令 $R$ 是一个环，并定义

$$
X:=\left\{((x_0,\ldots,x_n),(y_0:\ldots:y_n))\in\mathbb{A}^{n+1}_R\times_{\operatorname{Spec}(R)}\mathbb{P}^n_R\mid x_iy_j=x_jy_i\text{ 对所有 }i,j\right\}。
$$

1. 证明 $X$ 是 $\mathbb{A}^{n+1}_R\times_{\operatorname{Spec}(R)}\mathbb{P}^n_R$ 的一个闭子概形。
2. 证明 $X$ 作为 $\mathbb{P}^n_R$-概形同构于线丛 $\mathcal{O}_{\mathbb{P}^n_R}(-1)$ 的全空间 $V(\mathcal{O}_{\mathbb{P}^n_R}(-1))$。
3. 令 $\pi:X\to\mathbb{A}^{n+1}_R$ 是典范投影。证明限制

   $$
   \pi|_{\pi^{-1}(\mathbb{A}^{n+1}_R\setminus\{0\})}:\pi^{-1}(\mathbb{A}^{n+1}_R\setminus\{0\})\longrightarrow\mathbb{A}^{n+1}_R\setminus\{0\}
   $$

   是一个同构，并且

   $$
   \pi^{-1}(0)\cong\mathbb{P}^n_R。
   $$

4. 定义

   $$
   I:=(x_0,\ldots,x_n)\subseteq\mathcal{O}_{\mathbb{A}^{n+1}_R}，
   $$

   令 $f:S\to\mathbb{A}^{n+1}_R$ 是一个态射，使得理想层

   $$
   f^{-1}(I)\mathcal{O}_S\subseteq\mathcal{O}_S
   $$

   是可逆的。证明 $f$ 唯一地分解通过 $\pi$。

注：概形 $X$ 称为 $\mathbb{A}^{n+1}_R$ 在闭子概形 $0\in\mathbb{A}^{n+1}_R$ 中的爆破。

**习题 4（4 分）**：

1. 证明闭浸入在复合与基变换下稳定。证明若 $f:X\to Y$、$g:Y\to S$ 是概形态射，且 $g$ 与 $g\circ f$ 都是闭浸入，则 $f$ 也是闭浸入。
2. 令 $f:X\to Y$、$g:Y\to S$ 是两个概形态射。假设 $g\circ f$ 是紧合的且 $g$ 是分离的。证明 $f$ 是紧合的。

