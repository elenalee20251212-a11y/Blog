---
title: Real Analysis 第二章 3 Fubini 定理：应用
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 9
---

# 2 积分理论

## 3 Fubini 定理（续）

### 3.2 Fubini 定理的应用

**定理 3.2**：设 $f(x,y)$ 是 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上的非负可测函数。则对几乎所有 $y\in\mathbb{R}^{d_2}$：

- (i) 截面 $f^y$ 在 $\mathbb{R}^{d_1}$ 上可测；
- (ii) 函数 $y\mapsto\int_{\mathbb{R}^{d_1}}f^y(x)\,dx$ 在 $\mathbb{R}^{d_2}$ 上可测。

此外：
- (iii) $$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f(x,y)\,dx\right)dy =\int_{\mathbb{R}^d}f(x,y)\,dx\,dy \quad\text{在扩展实数意义下成立。}$$

实践中，这个定理常与 Fubini 定理合用。<sup>3</sup>事实上，设给定 $\mathbb{R}^d$ 上的可测函数 $f$，需要计算 $\int_{\mathbb{R}^d}f$。为了说明可以使用迭代积分，先将本定理应用于 $|f|$。这样就可以自由计算（或估计）非负函数 $|f|$ 的迭代积分。若这些积分有限，定理 3.2 保证 $f$ 可积，即 $\int|f|<\infty$。这样便满足 Fubini 定理的假设，可以用该定理计算 $f$ 的积分。

*定理 3.2 的证明*：考虑截断函数$$f_k(x,y)= \begin{cases} f(x,y),&|(x,y)|<k\ \text{且}\ f(x,y)<k,\\ 0,&\text{其他情形}. \end{cases}$$

原书的这一截断在 $f(x,y)=+\infty$ 处始终为零，因此只有在 $f$ 几乎处处有限时才有 $f_k\nearrow f$。为兼顾前文允许的扩展值非负函数，以下可改用 $f_k(x,y)=\min\{f(x,y),k\}\chi_{\{|(x,y)|<k\}}(x,y)$；它仍可积，并且处处递增到 $f$。当 $f$ 处处有限时，沿用原书截断也能完成下述证明。每个 $f_k$ 都可积。由 Fubini 定理 (i)，存在零测集 $E_k\subset\mathbb{R}^{d_2}$，使得对所有 $y\notin E_k$，截面 $f_k^y(x)$ 可测。令 $E=\bigcup_kE_k$，则 $m(E)=0$；对每个 $y\notin E$ 以及每个 $k$，$f_k^y(x)$ 都可测。又因 $f_k^y\nearrow f^y$，由单调收敛定理，只要 $y\notin E$，就有$$\int_{\mathbb{R}^{d_1}}f_k(x,y)\,dx\nearrow \int_{\mathbb{R}^{d_1}}f(x,y)\,dx \quad(k\to\infty).$$再由 Fubini 定理，$\int_{\mathbb{R}^{d_1}}f_k(x,y)\,dx$ 对所有 $y\notin E$ 都可测，因而 $\int_{\mathbb{R}^{d_1}}f(x,y)\,dx$ 也可测。再应用一次单调收敛定理，得到$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f_k(x,y)\,dx\right)dy \longrightarrow \int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f(x,y)\,dx\right)dy.\quad (11)$$由 Fubini 定理 (iii)，$$\int_{\mathbb{R}^{d_2}}\left(\int_{\mathbb{R}^{d_1}}f_k(x,y)\,dx\right)dy =\int_{\mathbb{R}^d}f_k.\quad (12)$$直接对 $f_k$ 再应用单调收敛定理可知$$\int_{\mathbb{R}^d}f_k\longrightarrow\int_{\mathbb{R}^d}f.\quad (13)$$结合式 (11)、(12)、(13)，定理 3.2 得证。$\square$

<sup>3</sup> 定理 3.2 由 Tonelli 提出。不过，为简便起见，我们将定理 3.2、定理 3.1 和推论 3.3 都称为 Fubini 定理。

**推论 3.3**：若 $E$ 是 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 中的可测集，则对几乎所有 $y\in\mathbb{R}^{d_2}$，截面$$E^y=\{x\in\mathbb{R}^{d_1}:(x,y)\in E\}$$是 $\mathbb{R}^{d_1}$ 中的可测集。此外，$m(E^y)$ 是 $y$ 的可测函数，且$$m(E)=\int_{\mathbb{R}^{d_2}}m(E^y)\,dy.$$这是将定理 3.2 的第一部分应用于 $\chi_E$ 立即得到的。关于 $\mathbb{R}^{d_2}$ 中的 $x$ 截面，显然也有对称结论。

由此已建立一个基本事实：若 $E$ 在 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上可测，则对几乎所有 $y\in\mathbb{R}^{d_2}$，截面 $E^y$ 在 $\mathbb{R}^{d_1}$ 中可测；交换 $x,y$ 的角色也成立。人们可能会猜想逆命题也成立。为看出并非如此，取 $\mathbb{R}$ 的不可测子集 $\mathcal N$，并定义$$E=[0,1]\times \mathcal N\subset\mathbb{R}\times\mathbb{R}.$$则$$E^y= \begin{cases} [0,1],&y\in \mathcal N,\\ \varnothing,&y\notin \mathcal N. \end{cases}$$因此每个 $E^y$ 都可测。然而，若 $E$ 可测，推论 3.3 将推出对几乎所有 $x$，$E_x=\{y\in\mathbb{R}:(x,y)\in E\}$ 可测。但当所有 $x\in[0,1]$ 时 $E_x=\mathcal N$，这与 $\mathcal N$ 不可测矛盾。

还有一个更惊人的例子：存在单位正方形 $[0,1]\times[0,1]$ 中的不可测集 $E$，其截面 $E^y$ 和 $E_x$ 都可测，并且对每个 $x,y\in[0,1]$，$m(E^y)=0$、$m(E_x)=1$。构造 $E$ 要用到实数上的一种非常反常的序关系 $\prec$，它满足对每个 $y\in\mathbb{R}$，集合 $\{x:x\prec y\}$ 至多可数。（这种序关系的构造见问题 5。）给定此序关系，令$$E=\{(x,y)\in[0,1]\times[0,1]:x\prec y\}.$$对每个 $y\in[0,1]$，$E^y=\{x:x\prec y\}$，故 $E^y$ 可数且 $m(E^y)=0$。类似地，$m(E_x)=1$，因为 $E_x$ 是 $[0,1]$ 去掉一个可数集所得。若 $E$ 可测，就会与推论 3.3 中的公式矛盾。

当把 $\mathbb{R}^d$ 看作乘积 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 时，考虑基本集合 $E=E_1\times E_2$（其中 $E_j\subset\mathbb{R}^{d_j}$）时，$E$ 与其截面 $E_x,E^y$ 的关系较为直接。

**命题 3.4**：若 $E=E_1\times E_2$ 是 $\mathbb{R}^d$ 中的可测集，且 $m_*(E_2)>0$，则 $E_1$ 可测。

*证明*：由推论 3.3，对几乎所有 $y\in\mathbb{R}^{d_2}$，截面函数$$(\chi_{E_1\times E_2})^y(x)=\chi_{E_1}(x)\chi_{E_2}(y)$$关于 $x$ 可测。事实上，存在某个 $y\in E_2$，使得上面的截面函数关于 $x$ 可测；对这样的 $y$，$\chi_{E_1\times E_2}(x,y)=\chi_{E_1}(x)$，因而 $E_1$ 可测。

为证明这样一个 $y$ 的确存在，利用假设 $m_*(E_2)>0$。令 $F$ 表示所有使截面 $E^y$ 可测的 $y$ 所成的集合。由前一推论，$m(F^c)=0$。然而 $E_2\cap F$ 非空，因为 $m_*(E_2\cap F)>0$。事实上，$E_2=(E_2\cap F)\cup(E_2\cap F^c)$，从而$$0<m_*(E_2)\le m_*(E_2\cap F)+m_*(E_2\cap F^c)=m_*(E_2\cap F),$$这里用了 $E_2\cap F^c$ 包含在一个零测集内。$\square$

要讨论上述结果的逆命题，需要下面的引理。

**引理 3.5**：若 $E_1\subset\mathbb{R}^{d_1}$、$E_2\subset\mathbb{R}^{d_2}$，则$$m_*(E_1\times E_2)\le m_*(E_1)m_*(E_2),$$并约定：若某个 $E_j$ 的外测度为零，则 $m_*(E_1\times E_2)=0$。

*证明*：给定 $\epsilon>0$。由定义，可在 $\mathbb{R}^{d_1}$ 中找到正方体 $\{Q_k\}_{k=1}^{\infty}$，并在 $\mathbb{R}^{d_2}$ 中找到正方体 $\{Q'_\ell\}_{\ell=1}^{\infty}$，使得$$E_1\subset\bigcup_{k=1}^{\infty}Q_k,\qquad E_2\subset\bigcup_{\ell=1}^{\infty}Q'_\ell.$$并且$$\sum_{k=1}^{\infty}|Q_k|\le m_*(E_1)+\epsilon,\qquad \sum_{\ell=1}^{\infty}|Q'_\ell|\le m_*(E_2)+\epsilon.$$由于 $E_1\times E_2\subset\bigcup_{k,\ell=1}^{\infty}Q_k\times Q'_\ell$，外测度的次可加性给出

$$

\begin{aligned}
m_*(E_1\times E_2)
&\le\sum_{k,\ell=1}^{\infty}|Q_k\times Q'_\ell|\\
&=\left(\sum_{k=1}^{\infty}|Q_k|\right)\left(\sum_{\ell=1}^{\infty}|Q'_\ell|\right)\\
&\le(m_*(E_1)+\epsilon)(m_*(E_2)+\epsilon).
\end{aligned}
$$

若 $E_1,E_2$ 的外测度都不为零，则由上式得到$$m_*(E_1\times E_2)\le m_*(E_1)m_*(E_2)+O(\epsilon).$$由于 $\epsilon$ 任意，所需不等式成立。若例如 $m_*(E_1)=0$，对每个正整数 $j$ 令 $E_2^j=E_2\cap\{y\in\mathbb{R}^{d_2}:|y|\le j\}$。由上述论证可知 $m_*(E_1\times E_2^j)=0$。当 $j\to\infty$ 时 $E_1\times E_2^j\nearrow E_1\times E_2$，所以 $m_*(E_1\times E_2)=0$。$\square$

**命题 3.6**：设 $E_1\subset\mathbb{R}^{d_1}$、$E_2\subset\mathbb{R}^{d_2}$ 都可测，则 $E=E_1\times E_2$ 是 $\mathbb{R}^d$ 中的可测集。此外，$$m(E)=m(E_1)m(E_2),$$并约定：若某个 $E_j$ 的测度为零，则 $m(E)=0$。

*证明*：只需证明 $E$ 可测；测度公式随后由推论 3.3 得出。由于每个 $E_j$ 都可测，存在 $\mathbb{R}^{d_j}$ 中的 $G_\delta$ 集 $G_j\supset E_j$，满足 $m_*(G_j-E_j)=0$（见第一章推论 3.5）。显然 $G=G_1\times G_2$ 在 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 中可测，并且$$(G_1\times G_2)-(E_1\times E_2) \subset\bigl((G_1-E_1)\times G_2\bigr)\cup\bigl(G_1\times(G_2-E_2)\bigr).$$由引理可知 $m_*(G-E)=0$，故 $E$ 可测。$\square$

由此命题得到以下推论。

**推论 3.7**：设 $f$ 是 $\mathbb{R}^{d_1}$ 上的可测函数。定义 $\widetilde f(x,y)=f(x)$，则 $\widetilde f$ 在 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上可测。

*证明*：可假设 $f$ 为实值函数。回忆对 $a\in\mathbb{R}$，集合 $E_1=\{x\in\mathbb{R}^{d_1}:f(x)<a\}$ 按定义可测。由于$$\{(x,y)\in\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}:\widetilde f(x,y)<a\}=E_1\times\mathbb{R}^{d_2},$$由前一命题可知 $\{\widetilde f(x,y)<a\}$ 对每个 $a\in\mathbb{R}$ 都可测。因此 $\widetilde f(x,y)$ 在 $\mathbb{R}^{d_1}\times\mathbb{R}^{d_2}$ 上可测。$\square$

最后回到微积分中最先出现的积分解释。这里想到的是 $\int f$ 描述 $f$ 的图像下方“面积”的观点。现在将它与 Lebesgue 积分联系起来，并说明这一观点如何推广到更一般的情形。

**推论 3.8**：设 $f(x)$ 是 $\mathbb{R}^d$ 上的非负函数，令$$\mathcal A=\{(x,y)\in\mathbb{R}^d\times\mathbb{R}:0\le y\le f(x)\}.$$则：

- (i) $f$ 在 $\mathbb{R}^d$ 上可测，当且仅当 $\mathcal A$ 在 $\mathbb{R}^{d+1}$ 中可测。
- (ii) 若满足 (i) 中的条件，则$$\int_{\mathbb{R}^d}f(x)\,dx=m(\mathcal A).$$

*证明*：若 $f$ 在 $\mathbb{R}^d$ 上可测，由前一命题，函数$$F(x,y)=y-f(x)$$在 $\mathbb{R}^{d+1}$ 上可测，于是 $\mathcal A=\{y\ge0\}\cap\{F\le0\}$ 立即可测。

反过来，假设 $\mathcal A$ 可测。对每个 $x\in\mathbb{R}^d$，截面 $\mathcal A_x=\{y\in\mathbb{R}:(x,y)\in \mathcal A\}$ 是闭区间，即 $\mathcal A_x=[0,f(x)]$。因此由推论 3.3（交换 $x,y$ 的角色），$m(\mathcal A_x)=f(x)$ 可测。此外，$$m(\mathcal A)=\int\chi_{\mathcal A}(x,y)\,dx\,dy =\int_{\mathbb{R}^d}m(\mathcal A_x)\,dx =\int_{\mathbb{R}^d}f(x)\,dx,$$得证。原书在这段逆向证明中将 $x$ 的空间及随后两个积分域写作 $\mathbb{R}^{d_1}$；这里按本推论的设定统一写作 $\mathbb{R}^d$。$\square$

本节最后给出一个有用结果。

**命题 3.9**：若 $f$ 是 $\mathbb{R}^d$ 上的可测函数，则 $\widetilde f(x,y)=f(x-y)$ 在 $\mathbb{R}^d\times\mathbb{R}^d$ 上可测。

取 $E=\{z\in\mathbb{R}^d:f(z)<a\}$，可知只需证明：若 $E\subset\mathbb{R}^d$ 可测，则 $\widetilde E=\{(x,y):x-y\in E\}$ 在 $\mathbb{R}^d\times\mathbb{R}^d$ 中可测。若 $\mathcal O$ 是开集，则 $\widetilde{\mathcal O}$ 也是开集；取可数交可知，若 $E$ 是 $G_\delta$ 集，则 $\widetilde E$ 也是 $G_\delta$ 集。

下面处理 $m(E)=0$ 的情形。令 $B_k=\{y\in\mathbb{R}^d:|y|<k\}$，并令 $\widetilde E_k=\widetilde E\cap(\mathbb{R}^d\times B_k)$。只需证明对每个 $k$ 都有 $m(\widetilde E_k)=0$。原书在此将待证结论写成“假设”，并将 $B_k$ 同时用于 $y$ 空间中的球及乘积空间中的柱集；这里按后续计算明确区分这两个集合。再取 $\mathbb{R}^d$ 中的开集 $\mathcal O$，计算 $m(\widetilde{\mathcal O}\cap(\mathbb{R}^d\times B_k))$。由于 $\chi_{\widetilde{\mathcal O}\cap(\mathbb{R}^d\times B_k)}(x,y)=\chi_{\mathcal O}(x-y)\chi_{B_k}(y)$，

$$

\begin{aligned}
m(\widetilde{\mathcal O}\cap(\mathbb{R}^d\times B_k))
&=\int\chi_{\mathcal O}(x-y)\chi_{B_k}(y)\,dy\,dx\\
&=\int\left(\int\chi_{\mathcal O}(x-y)\,dx\right)\chi_{B_k}(y)\,dy\\
&=m(\mathcal O)m(B_k),
\end{aligned}
$$

这里用了测度的平移不变性。由于 $m(E)=0$，存在一列开集 $\mathcal O_n$，满足 $E\subset \mathcal O_n$ 且 $m(\mathcal O_n)\to0$。由上式，对每个固定的 $k$，$\widetilde E_k\subset\widetilde{\mathcal O}_n\cap(\mathbb{R}^d\times B_k)$，且当 $n\to\infty$ 时 $m(\widetilde{\mathcal O}_n\cap(\mathbb{R}^d\times B_k))\to0$。故 $m(\widetilde E_k)=0$，从而 $m(\widetilde E)=0$。最后回忆，每个可测集 $E$ 都可写成一个 $G_\delta$ 集与一个零测集之差，命题得证。$\square$
