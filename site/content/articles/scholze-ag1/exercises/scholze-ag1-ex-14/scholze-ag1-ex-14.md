---
title: "代数几何 I：习题单 14"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-14
category: mathematics/algebraic-geometry/scholze-ag1
order: 43
---

# 习题单 14（2017-02-07 交）

**习题 1**：令 $k$ 是一个域。

1. 证明群 $\operatorname{GL}_{n+1}(k)$ 自然地作用在 $\mathbb{P}^n_k$ 上，并且这个作用通过

   $$
   \operatorname{PGL}_{n+1}(k):=\operatorname{GL}_{n+1}(k)/k^{\times}
   $$

   分解。
2. 证明 $\mathbb{P}^n_k$ 的任意自同构都可以提升为二元组 $(\mathbb{P}^n_k,\mathcal{O}_{\mathbb{P}^n_k}(1))$ 的自同构。

   提示：使用 $\operatorname{Pic}(\mathbb{P}^n_k)\cong\mathbb{Z}$。
3. 证明

   $$
   \operatorname{Aut}_k(\mathbb{P}^n_k)\cong\operatorname{PGL}_{n+1}(k)，
   $$

   其中 $\operatorname{Aut}_k(\mathbb{P}^n_k)$ 表示 $\mathbb{P}^n_k$ 的 $k$-自同构群。

**习题 2**：令 $X$ 是拟紧拟分离概形，并令 $A:=\Gamma(X,\mathcal{O}_X)$。证明以下条件等价：

1. 存在一个开浸入 $X\lhook\joinrel\longrightarrow Y$，其中 $Y$ 是仿射概形。
2. 典范态射

   $$
   X\longrightarrow\operatorname{Spec}(A)
   $$

   是开浸入。
3. 对 $f\in A$，开子集 $D(f)$ 构成 $X$ 的一个拓扑基。
4. 线丛 $\mathcal{O}_X$ 是充足的。

注：满足这些性质的拟紧拟分离概形 $X$ 称为拟仿射概形。

**习题 3**：令 $X$ 是带有充足线丛 $\mathcal{L}$ 的概形。

1. 证明对所有 $m>0$ 及 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$，开集 $D(s)\subseteq X$ 是拟仿射的。

   提示：使用习题 2。
2. 令 $x_1,\ldots,x_n\in X$ 是若干点。证明存在 $m>0$ 以及截面 $s\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $D(s)$ 是仿射的，并且 $x_1,\ldots,x_n\in D(s)$。

   提示：在分次环

   $$
   R:=\bigoplus_{d\geq0}\Gamma(X,\mathcal{L}^{\otimes d})
   $$

   中定义素理想 $\mathfrak{p}_i$：

   $$
   f\in\mathfrak{p}_i\Longleftrightarrow f(x_i)=0，
   $$

   并利用环 $R$ 中的素理想避开，找到 $s_0\in\Gamma(X,\mathcal{L}^{\otimes m})$，使得 $x_1,\ldots,x_n\in D(s_0)$。使用第 1 问，将问题化为 $X$ 是拟仿射的情形。

**习题 4**：令 $X$ 是带有充足线丛的概形。证明 $X$ 是分离的。

提示：使用习题 3 与分离性的赋值判别法。

