---
title: Real Analysis 第六章 1 抽象测度空间与 Carathéodory 定理
date: 2026-10-20T16:58:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 31
---

# 6 抽象测度与积分理论

“那么，最自然的做法就是把这些特征性质本身作为研究的主要对象：定义并处理一些抽象对象，除了满足所要发展的理论本身所要求的条件以外，不再对它们附加其他条件。”这一方法在数学史上各个时代都或多或少地被数学家采用过。欧几里得几何以及十六、十七世纪的符号代数都由此产生；不过，直到较近时期，这种称为公理化方法的做法才得到系统发展，并被贯彻到逻辑上的最终结论。我们打算用刚才所说的公理化方法处理测度论与积分论。——C. Carathéodory，1918 年

积分在数学的许多领域中都发挥着重要作用。分析各种不同空间上的问题时，人们都会以某种形式使用积分。在某些情形下，对这些空间上的连续函数或其他简单函数积分就足够了；但对许多更深入的问题进行研究，则需要以测度论更精细的思想为基础。本章的目标是把这些思想从 $\mathbb R^d$ 的范围推广出去。

本章从 Carathéodory 的一个有力洞见及其导出的定理出发，这些定理使我们能在非常一般的情形下构造测度。完成这一构造之后，便可沿熟悉的路径推导一般背景中的积分基本事实。我们将应用抽象理论得到若干有用结果：乘积测度理论、作为其推论的极坐标积分公式、实线上 Lebesgue–Stieltjes 积分及相应 Borel 测度的构造，以及绝对连续性的普遍概念。最后讨论遍历论的一些基本极限定理；这既展示所建立的抽象框架，也将本章与第三章研究的微分定理联系起来。

## 1 抽象测度空间

测度空间由一个集合 $X$ 及两个基本对象组成。

(I) 一个 $\sigma$-代数 $\mathcal M$，其中的集合称为“可测”集合；它是 $X$ 的子集所成的非空集合族，并且对补集以及可数并、可数交封闭。

(II) 一个测度 $\mu:\mathcal M\to[0,\infty]$，满足以下定义性质：若 $E_1,E_2,\ldots$ 是 $\mathcal M$ 中可数个两两不交的集合，则
$$\mu\left(\bigcup_{n=1}^{\infty}E_n\right)=\sum_{n=1}^{\infty}\mu(E_n).$$

因此，测度空间常记作三元组 $(X,\mathcal M,\mu)$，以强调它的三个主要组成部分。有时若不会引起歧义，也简记为 $(X,\mu)$，或直接称为 $X$。测度空间常具有的一个性质是 $\sigma$-有限性：若 $X$ 可写成可数个有限测度可测集的并，则称其为 $\sigma$-有限。

在这一初始阶段，先给出测度空间的两个简单例子。

(i) 第一个是离散情形：令 $X$ 为可数集 $X=\{x_n\}_{n=1}^{\infty}$，$\mathcal M$ 为 $X$ 的所有子集所成的集合族，并由给定的扩展非负数列 $\{\mu_n\}_{n=1}^{\infty}$ 通过 $\mu(\{x_n\})=\mu_n$ 确定测度。注意 $\mu(E)=\sum_{x_n\in E}\mu_n$。
若对所有 $n$ 都有 $\mu_n=1$，则称 $\mu$ 为计数测度，也记作 $\#$。此时积分不过是绝对收敛级数的求和。

(ii) 令 $X=\mathbb R^d$，$\mathcal M$ 为 Lebesgue 可测集全体，并令 $\mu(E)=\int_Ef\,dx$，其中 $f$ 是给定的非负可测函数。取 $f=1$ 就得到 Lebesgue 测度。由第二章证明的非负函数积分通常的可加性与极限性质可知，$\mu$ 可数可加。

要构造出适用于大多数应用的测度空间，还需要进一步的思想；下面转向这些内容。

### 1.1 外测度与 Carathéodory 定理

要在一般背景下开始构造测度及其相应的可测集，与第一章讨论 Lebesgue 测度的特殊情形一样，需要先引入“外”测度的概念。定义如下。

**定义**：设 $X$ 是一个集合。$X$ 上的外测度 $\mu^*$ 是从 $X$ 的所有子集到 $[0,\infty]$ 的函数，并满足下列性质：

(i) $\mu^*(\varnothing)=0$。

(ii) 若 $E_1\subset E_2$，则 $\mu^*(E_1)\le\mu^*(E_2)$。

(iii) 若 $E_1,E_2,\ldots$ 是可数个集合，则
$$\mu^*\left(\bigcup_{j=1}^{\infty}E_j\right)\le\sum_{j=1}^{\infty}\mu^*(E_j).$$

例如，第一章定义的 $\mathbb R^d$ 上 Lebesgue 外测度 $m^*$ 具有上述所有性质。事实上，这个例子属于一大类外测度：它们通过某族特殊集合的覆盖得到，并把这些特殊集合的测度视为已知。第 1.3 节将用“前测度”的概念系统化这一思想。另一类不同的例子是第七章定义的外 $\alpha$ 维 Hausdorff 测度 $m_\alpha^*$。

给定外测度 $\mu^*$ 后，面临的问题是如何定义与之对应的可测集。对 $\mathbb R^d$ 上的 Lebesgue 测度而言，这类集合可用它们相对于开集（或闭集）的外测度差来刻画。一般情形中，Carathéodory 找到了一个巧妙的替代条件。

若 $X$ 中的集合 $E$ 满足
$$
\tag{1}
\mu^*(A)=\mu^*(E\cap A)+\mu^*(E^c\cap A)
$$
对每个 $A\subset X$ 都成立，则称 $E$ 为 Carathéodory 可测集，或简称可测集。换言之，$E$ 将任意集合 $A$ 分成两部分，而这两部分相对于外测度表现良好。因此，有时也把 (1) 称为分离条件。可以证明，对带有 Lebesgue 外测度的 $\mathbb R^d$，定义 (1) 中的可测性等价于第一章给出的 Lebesgue 可测性定义（见练习 3）。

首先注意，要证明 $E$ 可测，只需验证
$$\mu^*(A)\ge\mu^*(E\cap A)+\mu^*(E^c\cap A)\quad\text{对所有 }A\subset X,$$
因为反向不等式由外测度的次可加性 (iii) 自动成立。由定义立即可知，外测度为零的集合必可测。关于定义 (1) 的重要事实总结如下。

**定理 1.1**：给定集合 $X$ 上的外测度 $\mu^*$，Carathéodory 可测集所成的集合族 $\mathcal M$ 是一个 $\sigma$-代数。此外，$\mu^*$ 限制在 $\mathcal M$ 上是一个测度。

*证明*：显然 $\varnothing$ 与 $X$ 属于 $\mathcal M$；条件 (1) 所具有的对称性说明，只要 $E\in\mathcal M$，就有 $E^c\in\mathcal M$。所以 $\mathcal M$ 非空且对取补封闭。

接下来证明 $\mathcal M$ 对两两不交集合的有限并封闭，并且 $\mu^*$ 在 $\mathcal M$ 上有限可加。（原文此处限定为两两不交集合的有限并，以下证明则先处理任意 $E_1,E_2$ 的并。）事实上，若 $E_1,E_2\in\mathcal M$，且 $A\subset X$ 任意，则先对 $E_2$、再对 $E_1$ 使用可测性条件，得到
$$
\begin{aligned}
\mu^*(A)&=\mu^*(E_2\cap A)+\mu^*(E_2^c\cap A)\\
&=\mu^*(E_1\cap E_2\cap A)+\mu^*(E_1^c\cap E_2\cap A)\\
&\qquad+\mu^*(E_1\cap E_2^c\cap A)+\mu^*(E_1^c\cap E_2^c\cap A)\\
&\ge\mu^*((E_1\cup E_2)\cap A)+\mu^*((E_1\cup E_2)^c\cap A).
\end{aligned}
$$
原文在换行处重复排印了一个加号，译文按代数表达式保留一个加号。最后一个不等式用到了 $\mu^*$ 的次可加性，以及
$$E_1\cup E_2=(E_1\cap E_2)\cup(E_1^c\cap E_2)\cup(E_1\cap E_2^c).$$
因此 $E_1\cup E_2\in\mathcal M$。若 $E_1,E_2$ 不交，则
$$\begin{aligned}\mu^*(E_1\cup E_2)&=\mu^*(E_1\cap(E_1\cup E_2))+\mu^*(E_1^c\cap(E_1\cup E_2))\\&=\mu^*(E_1)+\mu^*(E_2).\end{aligned}$$

最后，只需证明 $\mathcal M$ 对可数个两两不交集合的并封闭，且 $\mu^*$ 在 $\mathcal M$ 上可数可加。设 $E_1,E_2,\ldots$ 是 $\mathcal M$ 中可数个两两不交集合，定义
$$G_n=\bigcup_{j=1}^nE_j,\qquad G=\bigcup_{j=1}^{\infty}E_j.$$
对每个 $n$，$G_n$ 是 $\mathcal M$ 中有限个集合的并，所以 $G_n\in\mathcal M$。而且对任意 $A\subset X$，
$$\begin{aligned}\mu^*(G_n\cap A)&=\mu^*(E_n\cap(G_n\cap A))+\mu^*(E_n^c\cap(G_n\cap A))\\&=\mu^*(E_n\cap A)+\mu^*(G_{n-1}\cap A)\\&=\sum_{j=1}^n\mu^*(E_j\cap A),\end{aligned}$$
最后一个等式由归纳法得到。由于 $G_n\in\mathcal M$ 且 $G^c\subset G_n^c$，
$$\mu^*(A)=\mu^*(G_n\cap A)+\mu^*(G_n^c\cap A)\ge\sum_{j=1}^n\mu^*(E_j\cap A)+\mu^*(G^c\cap A).$$
令 $n\to\infty$，得到
$$
\begin{aligned}
\mu^*(A)&\ge\sum_{j=1}^{\infty}\mu^*(E_j\cap A)+\mu^*(G^c\cap A)\\
&\ge\mu^*(G\cap A)+\mu^*(G^c\cap A)\\
&\ge\mu^*(A).
\end{aligned}
$$
因此上述不等式全都取等号，从而 $G\in\mathcal M$。再在上式中取 $A=G$，便得 $\mu^*$ 在 $\mathcal M$ 上可数可加，定理得证。$\square$

前面已经看到，外测度为零的集合是 Carathéodory 可测的。由定理所得测度空间 $(X,\mathcal M,\mu)$ 因而是完备的：若 $F\in\mathcal M$ 且 $\mu(F)=0$，那么任意 $E\subset F$ 都属于 $\mathcal M$。
