---
title: Real Analysis 第一章 5 Brunn–Minkowski 不等式
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 3
---

# 1 测度论

## 5* Brunn–Minkowski 不等式

加法和标量乘法是向量空间的基本结构，所以这些运算的性质在 $\mathbb{R}^d$ 上的 Lebesgue 测度理论中发挥根本作用，并不令人意外。我们已经讨论过与此有关的平移不变性和对于伸缩的相对不变性。这里研究两个可测集 $A$、$B$ 的和，定义为$$A+B=\{x\in\mathbb{R}^d:x=x'+x'',\quad x'\in A,\ x''\in B\}.$$

这一概念在许多问题中都很重要，特别是在凸集理论中；第三章将把它应用于等周问题。

首先可以提出一个虽然含糊、却很自然的问题：假定 $A$、$B$、$A+B$ 都可测，能否用 $A$、$B$ 的测度给出 $A+B$ 的测度的一般估计？容易看出，不可能只用 $m(A)$ 和 $m(B)$ 控制 $m(A+B)$ 的上界。事实上，简单的例子表明，可能有 $m(A)=m(B)=0$ 而 $m(A+B)>0$，参见练习 20。

反过来，可以寻求形如$$m(A+B)^\alpha\ge c_\alpha\bigl(m(A)^\alpha+m(B)^\alpha\bigr)$$的一般估计，其中 $\alpha>0$，常数 $c_\alpha$ 不依赖于 $A$ 和 $B$。显然，所能期望的最佳常数是 $c_\alpha=1$。考察凸集可以理解指数 $\alpha$ 的作用。集合 $A$ 称为**凸集**，如果只要 $x,y\in A$，连接它们的线段 $\{xt+y(1-t):0\le t\le1\}$ 也包含于 $A$。回顾 $\lambda A=\{\lambda x:x\in A\}$，$\lambda>0$，注意到：当 $A$ 凸时，$A+\lambda A=(1+\lambda)A$。而 $m((1+\lambda)A)=(1+\lambda)^dm(A)$，所以设想中的不等式只有在对所有 $\lambda>0$ 都有 $(1+\lambda)^{d\alpha}\ge1+\lambda^{d\alpha}$ 时才能成立。现在，$$ (a+b)^\gamma\ge a^\gamma+b^\gamma,\qquad\gamma\ge1,\ a,b\ge0,\quad (7)$$而当 $0\le\gamma\le1$ 时反向不等式成立，参见练习 38。因此 $\alpha\ge1/d$。而且，(7) 表明指数为 $1/d$ 的不等式蕴含所有 $\alpha\ge1/d$ 的对应不等式，于是自然得到$$m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}.\quad (8)$$

证明 (8) 之前，需要说明一个技术障碍。即使 $A$、$B$ 可测，也未必能推出 $A+B$ 可测，参见下一章练习 13。不过，容易看出，如果例如 $A$、$B$ 都是闭集，或者其中一个是开集，就不会出现这一困难，参见练习 19。

考虑到这些情况，主要结果可以表述如下。

**定理 5.1**：设 $A$、$B$ 是 $\mathbb{R}^d$ 中的可测集，并且 $A+B$ 也可测，则不等式 (8) 成立。

*证明*：先验证 $A$、$B$ 是矩形的情形。设其各边长分别为 $\{a_j\}_{j=1}^d$、$\{b_j\}_{j=1}^d$，则 (8) 变为$$\left(\prod_{j=1}^d(a_j+b_j)\right)^{1/d}\ge\left(\prod_{j=1}^da_j\right)^{1/d}+\left(\prod_{j=1}^db_j\right)^{1/d}.\quad (9)$$

由齐次性，可将其化为对每个 $j$ 都有 $a_j+b_j=1$ 的特殊情形。事实上，用 $\lambda_ja_j$、$\lambda_jb_j$ 分别代替 $a_j$、$b_j$，其中 $\lambda_j>0$，会使 (9) 的两边都乘上 $(\lambda_1\lambda_2\cdots\lambda_d)^{1/d}$，所以只需取 $\lambda_j=(a_j+b_j)^{-1}$。作此归约后，(9) 直接来自算术—几何平均不等式，参见练习 39：$$\frac1d\sum_{j=1}^dx_j\ge\left(\prod_{j=1}^dx_j\right)^{1/d},\qquad\text{所有 }x_j\ge0.$$分别取 $x_j=a_j$、$x_j=b_j$，再将两个不等式相加即可。

接下来，设 $A$、$B$ 各自都是有限多个内部两两不交的矩形的并。对组成 $A$、$B$ 的矩形总数 $n$ 归纳，证明 (8)。这里必须注意：分别任意平移 $A$、$B$，不影响所需不等式。事实上，将 $A$ 替换为 $A+h$、$B$ 替换为 $B+h'$，会将 $A+B$ 替换为 $A+B+h+h'$，相应测度不变。选取组成 $A$ 的两个不交矩形 $R_1$、$R_2$，它们可以由一个平行于坐标超平面的超平面隔开。因此，适当平移后，可以假设对某个 $j$，$R_1$ 位于 $A_-=A\cap\{x_j\le0\}$ 中，$R_2$ 位于 $A_+=A\cap\{0\le x_j\}$ 中。注意，$A_+$、$A_-$ 各自所含矩形的个数都至少比 $A$ 少一个，且 $A=A_-\cup A_+$。

再平移 $B$，使 $B_-=B\cap\{x_j\le0\}$ 和 $B_+=B\cap\{x_j\ge0\}$ 满足$$\frac{m(B_\pm)}{m(B)}=\frac{m(A_\pm)}{m(A)}.$$

然而，$A+B\supset(A_++B_+)\cup(A_-+B_-)$，右侧的并在忽略零测集后是不交的，因为两部分位于不同的半空间。此外，组成 $A_+$、$B_+$ 的矩形总数，以及组成 $A_-$、$B_-$ 的矩形总数，都小于 $n$。所以可应用归纳假设，得到$$\begin{aligned}m(A+B)&\ge m(A_++B_+)+m(A_-+B_-)\\&\ge\bigl(m(A_+)^{1/d}+m(B_+)^{1/d}\bigr)^d+\bigl(m(A_-)^{1/d}+m(B_-)^{1/d}\bigr)^d\\&=m(A_+)\left[1+\left(\frac{m(B)}{m(A)}\right)^{1/d}\right]^d+m(A_-)\left[1+\left(\frac{m(B)}{m(A)}\right)^{1/d}\right]^d\\&=\bigl(m(A)^{1/d}+m(B)^{1/d}\bigr)^d.\end{aligned}$$这就证明了 $A$、$B$ 都是内部两两不交的矩形的有限并时的 (8)。

由此很快可以推出 $A$、$B$ 都是有限测度开集的情形。事实上，由定理 1.4，对任意 $\epsilon>0$，可找到几乎不交的矩形的有限并 $A_\epsilon$、$B_\epsilon$，使得 $A_\epsilon\subset A$、$B_\epsilon\subset B$，且 $m(A)\le m(A_\epsilon)+\epsilon$、$m(B)\le m(B_\epsilon)+\epsilon$。由于 $A+B\supset A_\epsilon+B_\epsilon$，将 (8) 用于 $A_\epsilon$、$B_\epsilon$，再取极限，就得到所需结论。

接着推广到 $A$、$B$ 为任意紧集的情形。首先 $A+B$ 也是紧集；若定义 $A^\epsilon=\{x:d(x,A)<\epsilon\}$，则各 $A^\epsilon$ 都开，且当 $\epsilon\to0$ 时 $A^\epsilon\searrow A$。类似地定义 $B^\epsilon$、$(A+B)^\epsilon$，还可观察到 $A+B\subset A^\epsilon+B^\epsilon\subset(A+B)^{2\epsilon}$。因此令 $\epsilon\to0$，$A^\epsilon$、$B^\epsilon$ 满足的 (8) 就推出 $A$、$B$ 的结论。

最后，对于假定 $A$、$B$ 和 $A+B$ 都可测的一般情形，像定理 3.4(iii) 那样，从内部用紧集逼近 $A$、$B$，即可得到结论。$\square$

