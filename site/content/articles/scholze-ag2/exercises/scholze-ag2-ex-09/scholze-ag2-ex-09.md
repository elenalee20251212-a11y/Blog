---
title: "代数几何 II：习题 9"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-09
category: mathematics/algebraic-geometry/scholze-ag2
order: 32
---

# 习题 9

**题目 1（4 分）**：设 $f:Y\to X$ 是概形的一个态射，$F$ 是 $Y$ 上的阿贝尔群层。证明对所有 $n\geq0$，若满足以下条件之一，则典范映射
$$
H^n(X,f_*F)\longrightarrow H^n(Y,F)
$$
是同构：

1. $f$ 是闭浸入；
2. $f$ 是仿射的，且 $F$ 是拟凝聚 $\mathcal O_Y$-模。

**题目 2（4 分）**：设 $X$ 是拓扑空间，$F$ 是 $X$ 上的阿贝尔群层，且 $X=U\cup V$ 是开覆盖。证明存在自然的长正合 Mayer–Vietoris 列
$$
\cdots\longrightarrow H^i(X,F)\longrightarrow H^i(U,F)\oplus H^i(V,F)\longrightarrow H^i(U\cap V,F)\longrightarrow H^{i+1}(X,F)\longrightarrow\cdots。
$$

**提示**：分析一个适当的谱序列。

**题目 3（4 分）**：设 $A$ 是一个环，$d<0$（$d\geq0$ 的情形已经在讲义中处理）。证明对所有 $n$ 和 $i\geq0$，
$$
H^i(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A}(d))\simeq
\begin{cases}
0,&i<n，\\
\bigl(x_0\cdots x_nA[x_0^{-1},\ldots,x_n^{-1}]\bigr)_d,&i=n，
\end{cases}
$$
其中下标 $d$ 表示齐次多项式的 $d$ 次齐次部分。因此，特别地，当 $-n-1<d<0$ 时，
$$
H^*(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A}(d))=0。
$$

**提示**：使用 $\mathbb P^n_A$ 的标准覆盖上的 Čech 上同调。为了证明消失结论，对 $n$ 作归纳，并使用短正合列
$$
0\longrightarrow \mathcal O_{\mathbb P^n_A}(d-1)\xrightarrow{\cdot x_0}\mathcal O_{\mathbb P^n_A}(d)\longrightarrow i_*\mathcal O_{\mathbb P^{n-1}_A}(d)\longrightarrow0，
$$
其中
$$
i:\mathbb P^{n-1}_A\longrightarrow\mathbb P^n_A,\qquad(x_1:\ldots:x_n)\longmapsto(0:x_1:\ldots:x_n)。
$$

**题目 4（4 分）**：证明
$$
\dim_kH^i\bigl(\mathbb P^n_k,\mathop{\bigwedge}\nolimits^j\Omega^1_{\mathbb P^n_k/k}\bigr)=
\begin{cases}
1,&i=j\leq n，\\
0,&\text{其他情形}。
\end{cases}
$$
并尝试找出显式生成元。推出当 $n\geq2$ 时，$\Omega^1_{\mathbb P^n_k/k}$ 不是线丛的扩张。

**提示**：使用习题单 7 的习题 1 中的 Euler 序列。

提交时间：2017 年 6 月 26 日（星期一）。
