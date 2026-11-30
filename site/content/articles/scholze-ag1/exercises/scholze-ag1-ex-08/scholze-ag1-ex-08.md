---
title: "代数几何 I：习题单 8"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-08
category: mathematics/algebraic-geometry/scholze-ag1
order: 37
---

# 习题单 8（2016-12-13 交）

令 $n\geq d\geq0$。

**习题 1（4 分）**：

1. 证明将概形 $X$ 送到如下同构类集合的函子是由一个定义在 $\operatorname{Spec}(\mathbb{Z})$ 上的概形 $\operatorname{Grass}_{n,d}$ 表示的，该概形称为 Grassmannian：

   $$
   \{\mathcal{O}_X^{\oplus n}\twoheadrightarrow\mathcal{E}\mid\mathcal{E}\text{ 局部自由且秩为 }d\}。
   $$

2. 证明态射

   $$
   \operatorname{Grass}_{n,d}\longrightarrow\mathbb{P}^{\binom nd-1}_{\mathbb{Z}}，
   $$

   将

   $$
   (\mathcal{O}_X^{\oplus n}\twoheadrightarrow\mathcal{E})\longmapsto(\mathcal{O}_X\cong\bigwedge^d\mathcal{O}_X^{\oplus n}\longrightarrow\bigwedge^d\mathcal{E})
   $$

   送出，其中 $\bigwedge^d\mathcal{F}$ 表示向量丛 $\mathcal{F}$ 的 $d$ 次外幂；证明当 $n=4,d=2$ 时它是闭嵌入。

   **备注**：这个映射称为 Plücker 嵌入，一般情形下也是闭嵌入。

**习题 2（4 分）**：

1. 令 $n\geq0$。证明函子

   $$
   X\longmapsto\{a:\mathcal{O}_X^{\oplus n}\to\mathcal{O}_X^{\oplus n}\mid a\text{ 是同构}\}
   $$

   由一个定义在 $\operatorname{Spec}(\mathbb{Z})$ 上的概形表示，该概形称为 $\operatorname{GL}_n$。
2. 令 $S$ 是一个概形，令 $\mathcal{E}$ 是 $S$ 上的向量丛。证明函子

   $$
   (f:X\to S)\longmapsto\{a:f^*\mathcal{E}\to f^*\mathcal{E}\mid a\text{ 是同构}\}
   $$

   由一个定义在 $S$ 上的概形表示，称为 $\operatorname{Aut}(\mathcal{E})$；它在 $S$ 上局部同构于 $\operatorname{GL}_n\times S$。

**习题 3（4 分）**：令 $X$ 是一个概形。

1. 证明拟凝聚模范畴 $\operatorname{QCoh}(X)$ 是 $\mathcal{O}_X$-模范畴 $\mathcal{O}_X\text{-Mod}$ 的一个满阿贝尔子范畴，并且在扩张下封闭。证明函子

   $$
   \operatorname{QCoh}(X)\longrightarrow\mathcal{O}_X\text{-Mod}
   $$

   是正合的。
2. 假设 $X$ 是诺特概形。将 1 中的结论对相干 $\mathcal{O}_X$-模范畴 $\operatorname{Coh}(X)$ 证明一遍。

**习题 4（4 分）**：令 $k$ 是一个域，令 $n\geq0$。令

$$
U_0=\operatorname{Spec}(k[T])，\qquad U_1=\operatorname{Spec}(k[T^{-1}])，
$$

且令交集

$$
U_0\cap U_1=\operatorname{Spec}(k[T^{\pm1}])
$$

是 $\mathbb{P}^1_k$ 的标准开覆盖。

1. 证明映射

   $$
   \begin{aligned}
   \{\text{秩为 }n\text{ 的向量丛的同构类}\}&\longrightarrow
   \operatorname{GL}_n(k[T])\backslash\operatorname{GL}_n(k[T^{\pm1}])/\operatorname{GL}_n(k[T^{-1}])，\\
   \mathcal{E}&\longmapsto(\alpha|_{U_0\cap U_1})^{-1}\circ\beta|_{U_0\cap U_1}
   \end{aligned}
   $$

   是良定义且为双射，其中 $\alpha:\mathcal{O}_{U_0}^{\oplus n}\to\mathcal{E}|_{U_0}$ 与 $\beta:\mathcal{O}_{U_1}^{\oplus n}\to\mathcal{E}|_{U_1}$ 是两个同构。
2. 证明映射

   $$
   \begin{aligned}
   \{(d_1,\ldots,d_n)\in\mathbb{Z}\mid d_1\geq\cdots\geq d_n\}&\longrightarrow
   \operatorname{GL}_n(k[T])\backslash\operatorname{GL}_n(k[T^{\pm1}])/\operatorname{GL}_n(k[T^{-1}])，\\
   d=(d_1,\ldots,d_n)&\longmapsto\operatorname{GL}_n(k[T])T^d\operatorname{GL}_n(k[T^{-1}])，
   \end{aligned}
   $$

   是双射，其中 $T^d$ 表示对角元为 $T^{d_1},\ldots,T^{d_n}$ 的对角矩阵。写出 $\mathbb{P}^1_k$ 上的所有向量丛（在同构意义下）。

