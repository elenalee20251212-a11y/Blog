---
title: "代数几何 I：习题单 7"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-07
category: mathematics/algebraic-geometry/scholze-ag1
order: 36
---

# 习题单 7（2016-12-06 交）

**习题 1（4 分）**：令 $S$ 是一个概形，令 $\mathcal{A}$ 是拟凝聚的 $\mathcal{O}_S$-代数。证明函子

$$
(f:Y\to S)\longmapsto\operatorname{Hom}_{\mathcal{O}_S\text{-alg}}(\mathcal{A},f_*\mathcal{O}_Y)
$$

在 $S$ 上概形的范畴上可表，由一个在 $S$ 上的概形表示，记为 $\operatorname{Spec}_{\mathcal{O}_S}\mathcal{A}$。

**习题 2（4 分）**：令 $R$ 是一个环。计算 $\mathcal{O}_{\mathbb{P}^n_R}(m)$ 的整体截面，其中 $m\in\mathbb{Z}$。

**习题 3（4 分）**：

1. 令 $S$ 是一个概形，令 $E$ 是 $S$ 上的向量丛。令 $s\in E(S)$ 是一个整体截面。证明存在唯一的 $S$ 的闭子概形 $V(s)$，使得态射 $f:Y\to S$ 分解通过 $V(s)$，当且仅当

   $$
   f^*(s)\in f^*E(Y)
   $$

   为零。
2. 回忆习题单 6 中的 Segre 嵌入

   $$
   f:\mathbb{P}^1_R\times_{\operatorname{Spec}(R)}\mathbb{P}^1_R\lhook\joinrel\longrightarrow\mathbb{P}^3_R。
   $$

   证明 $f$ 是闭嵌入，并且同构于适当的 $s,E$ 所确定的 $V(s)$。

**习题 4（4 分）**：令 $R$ 是一个环，并令 $X:=\mathbb{P}^n_R$。令 $\mathcal{M}$ 是一个有限型拟凝聚 $\mathcal{O}_X$-模。证明存在 $m_0\in\mathbb{Z}$，使得对每个 $m\geq m_0$，$\mathcal{M}\otimes_{\mathcal{O}_X}\mathcal{O}_X(m)$ 都由整体截面生成。如果 $R$ 是诺特环，推出 $X$ 的每个闭子概形都具有习题 3(i) 中所描述的形式。

