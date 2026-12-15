---
title: Real Analysis 第六章 3.3、4.1–4.2 Lebesgue–Stieltjes 积分与 Radon–Nikodym 定理
date: 2026-10-20T18:15:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 36
---

# 6 抽象测度与积分理论

### 3.3 $\mathbb R$ 上的 Borel 测度与 Lebesgue–Stieltjes 积分

Stieltjes 积分的引入，是为了推广 Riemann 积分 $\int_a^b f(x)\,dx$：对给定的区间 $[a,b]$ 上的递增函数 $F$，把增量 $dx$ 换成增量 $dF(x)$。本章从一般观点继续讨论这一思想。由此引出的问题是：如何刻画以这种方式得到的 $\mathbb R$ 上的测度，尤其是定义在实直线 Borel 集上的测度。

为了使下面得到的测度与递增函数之间具有唯一对应关系，首先需要对递增函数作适当的规范化。回忆，递增函数至多有可数个不连续点。若 $x_0$ 是其中一个不连续点，则左右极限
$$\lim_{\substack{x<x_0\\x\to x_0}}F(x)=F(x_0^-),\qquad \lim_{\substack{x>x_0\\x\to x_0}}F(x)=F(x_0^+)$$
都存在，并且 $F(x_0^-)<F(x_0^+)$，而 $F(x_0)$ 取这两个值之间的某个值。现在，如有必要，我们把 $F$ 在 $x_0$ 处的值改为 $F(x_0^+)$，并对每个不连续点都这样处理。所得函数仍然递增，而且处处右连续；这样的函数称为规范化的。主要结论如下。

**定理 3.5**：设 $F$ 是定义在 $\mathbb R$ 上的规范化递增函数。则在 $\mathbb R$ 的 Borel 集 $\mathcal B$ 上存在唯一测度 $\mu$（也记作 $dF$），使得当 $a<b$ 时，$\mu((a,b])=F(b)-F(a)$。反过来，若 $\mu$ 是 $\mathcal B$ 上在有界区间上有限的测度，则按下式定义的 $F$ 是递增且规范化的：$x>0$ 时 $F(x)=\mu((0,x])$，$F(0)=0$，$x<0$ 时 $F(x)=-\mu((x,0])$。（原文印作 $-\mu((-x,0])$，但该式对 $x<0$ 给出空区间；结合本定理的结论和证明，译文按应有的 $(x,0]$ 更正。）

证明之前先指出，测度 $\mu$ 在有界区间上有限这一条件至关重要。事实上，下一章将讨论的 Hausdorff 测度提供了与定理所处理情形很不相同的 $\mathbb R$ 上 Borel 测度的例子。

*证明*：在 $\mathbb R$ 的所有子集上定义函数 $\mu^*$：
$$\mu^*(E)=\inf\sum_{j=1}^{\infty}\bigl(F(b_j)-F(a_j)\bigr),$$
下确界取遍所有形如 $\bigcup_{j=1}^{\infty}(a_j,b_j]$ 的 $E$ 的覆盖。容易验证，$\mu^*$ 是 $\mathbb R$ 上的外测度。接下来观察，当 $a<b$ 时，$\mu^*((a,b])=F(b)-F(a)$。显然 $\mu^*((a,b])\leq F(b)-F(a)$，因为 $(a,b]$ 本身就是它的一个覆盖。反过来，假设 $\bigcup_{j=1}^{\infty}(a_j,b_j]$ 覆盖 $(a,b]$；那么对任意 $a<a'<b$，它也覆盖 $[a',b]$。由 $F$ 的右连续性，对给定的 $\epsilon>0$，总可选取 $b'_j>b_j$，使得 $F(b'_j)\leq F(b_j)+\epsilon/2^j$。于是开区间并 $\bigcup_{j=1}^{\infty}(a_j,b'_j)$ 覆盖 $[a',b]$。由该区间的紧致性，存在 $N$，使 $\bigcup_{j=1}^{N}(a_j,b'_j)$ 覆盖 $[a',b]$。由于 $F$ 递增，
$$
\begin{aligned}
F(b)-F(a')&\leq\sum_{j=1}^{N}\bigl(F(b'_j)-F(a_j)\bigr)\leq\sum_{j=1}^{N}\left(F(b_j)-F(a_j)+\frac{\epsilon}{2^j}\right)\\
&\leq\mu^*((a,b])+\epsilon.
\end{aligned}
$$
令 $a'\to a$，并再次利用 $F$ 的右连续性，得到 $F(b)-F(a)\leq\mu^*((a,b])+\epsilon$。由于 $\epsilon$ 任意，这就证明了 $F(b)-F(a)=\mu^*((a,b])$。

接下来证明 $\mu^*$ 是关于实直线上通常度量 $d(x,x')=|x-x'|$ 的度量外测度。由于 $\mu^*$ 是外测度，已有 $\mu^*(E_1\cup E_2)\leq\mu^*(E_1)+\mu^*(E_2)$；因此，只须在 $d(E_1,E_2)\geq\delta$（某个 $\delta>0$）时证明反向不等式。给定 $\epsilon>0$，取 $E_1\cup E_2$ 的覆盖 $\bigcup_{j=1}^{\infty}(a_j,b_j]$，使
$$\sum_{j=1}^{\infty}\bigl(F(b_j)-F(a_j)\bigr)\leq\mu^*(E_1\cup E_2)+\epsilon.$$
经过把区间 $(a_j,b_j]$ 细分为更小的半开区间，可设覆盖中每个区间的长度都小于 $\delta$。这样每个区间至多与 $E_1,E_2$ 中的一个相交。令 $J_1,J_2$ 分别为满足 $(a_j,b_j]$ 与 $E_1,E_2$ 相交的指标集合，则 $J_1\cap J_2=\varnothing$，并且 $E_1\subset\bigcup_{j\in J_1}(a_j,b_j]$、$E_2\subset\bigcup_{j\in J_2}(a_j,b_j]$。因此
$$
\begin{aligned}
\mu^*(E_1)+\mu^*(E_2)&\leq\sum_{j\in J_1}\bigl(F(b_j)-F(a_j)\bigr)+\sum_{j\in J_2}\bigl(F(b_j)-F(a_j)\bigr)\\
&\leq\sum_{j=1}^{\infty}\bigl(F(b_j)-F(a_j)\bigr)\\
&\leq\mu^*(E_1\cup E_2)+\epsilon.
\end{aligned}
$$
由于 $\epsilon$ 任意，得到所需反向不等式。

现在可以应用定理 1.5。它保证存在一个测度 $\mu$，使 Borel 集可测；又因为 $(a,b]$ 显然是 Borel 集，且前面已经证明 $\mu^*((a,b])=F(b)-F(a)$，所以 $\mu((a,b])=F(b)-F(a)$。

为了证明 $\mu$ 是满足此条件的唯一 Borel 测度，设另一个 Borel 测度 $\nu$ 也满足 $\nu((a,b])=F(b)-F(a)$。只须证明 $\nu$ 与 $\mu$ 在所有 Borel 集上一致。任意开区间都可写成互不相交并 $(a,b)=\bigcup_{j=1}^{\infty}(a_j,b_j]$：取严格递增数列 $b_j$，满足 $a<b_j<b$ 且 $b_j\to b$，并令 $a_1=a$、$a_{j+1}=b_j$。由于 $\nu$ 与 $\mu$ 在每个 $(a_j,b_j]$ 上一致，它们在 $(a,b)$ 上一致，从而在所有开区间上、进而在所有开集上一致。此外，$\nu$ 与 $\mu$ 在所有有界区间上都有限；由命题 1.3 的正则性可知，它们在所有 Borel 集上一致。

反过来，若从一个在有界区间上有限的 $\mathbb R$ 上 Borel 测度 $\mu$ 出发，并按定理陈述定义 $F$，则 $F$ 显然递增。为证其右连续性，以 $x_0>0$ 为例。集合 $E_n=(0,x_0+1/n]$ 递减趋于 $E=(0,x_0]$，故当 $n\to\infty$ 时 $\mu(E_n)\to\mu(E)$，因为 $\mu(E_1)<\infty$。这就是说 $F(x_0+1/n)\to F(x_0)$。由于 $F$ 递增，推出 $F$ 在 $x_0$ 右连续。对任意 $x_0\leq0$ 的论证类似，定理得证。$\square$

关于该定理还有几点说明。

(i) 若递增函数 $F$ 与 $G$ 之差为常数，则它们给出相同的测度。反过来也成立，因为对所有 $a<b$ 都有 $F(b)-F(a)=G(b)-G(a)$，当且仅当 $F-G$ 为常数。

(ii) 在定理证明中构造的测度 $\mu$ 定义在一个比 Borel 集更大的 $\sigma$-代数上，而且实际上是完备的。不过在应用中，将它限制在 Borel 集上通常已经足够。

(iii) 若闭区间 $[a,b]$ 上的规范化递增函数 $F$，可通过在 $x<a$ 时令 $F(x)=F(a)$、在 $x>b$ 时令 $F(x)=F(b)$，将其延拓到 $\mathbb R$。相应的测度 $\mu$ 使区间 $(-\infty,a]$ 和 $(b,\infty)$ 的测度为零。于是对每个关于 $\mu$ 可积的 $f$，常写作
$$\int_{\mathbb R}f(x)\,d\mu(x)=\int_a^bf(x)\,dF(x).$$
若 $F$ 来自定义在 $\mathbb R$ 上的递增函数 $F_0$，还可能需要考虑 $F_0$ 在 $a$ 处的跳跃。在这种情形下，有时将下式左边定义为右边会更方便：
$$\int_{a-}^{b}f(x)\,dF(x)\quad\text{定义为}\quad\int_a^bf(x)\,d\mu_0(x),$$
其中 $\mu_0$ 是与 $F_0$ 对应的测度。

(iv) 上述 Lebesgue–Stieltjes 积分的定义还可推广到有界变差函数。确实，设 $F$ 是 $[a,b]$ 上的复值函数，且 $F=\sum_{j=1}^{4}\epsilon_jF_j$，其中每个 $F_j$ 都递增且规范化，而 $\epsilon_j$ 为 $1,-1,i$ 或 $-i$。那么可定义 $\int_a^bf(x)\,dF(x)=\sum_{j=1}^{4}\epsilon_j\int_a^bf(x)\,dF_j(x)$；这里要求 $f$ 关于 Borel 测度 $\mu=\sum_{j=1}^{4}\mu_j$ 可积，其中 $\mu_j$ 是与 $F_j$ 对应的测度。

(v) 在下列情形中，这些积分的值可以更直接地计算。

(a) 若 $F$ 是 $[a,b]$ 上的绝对连续函数，则对每个关于 $\mu=dF$ 可积的 Borel 可测函数 $f$，
$$\int_a^bf(x)\,dF(x)=\int_a^bf(x)F'(x)\,dx.$$

(b) 设 $F$ 是第三章第 3.3 节所述的纯跳跃函数，在点列 $\{x_n\}_{n=1}^{\infty}$ 处的跳跃量为 $\{\alpha_n\}_{n=1}^{\infty}$。当 $f$ 连续且在某个有限区间之外为零时，
$$\int_a^bf(x)\,dF(x)=\sum_{n=1}^{\infty}f(x_n)\alpha_n.$$
特别地，对测度 $\mu$ 有 $\mu(\{x_n\})=\alpha_n$，而对不含任何 $x_n$ 的集合 $E$，$\mu(E)=0$。

(c) 一个特殊例子是 Heaviside 函数 $H$，定义为 $x\geq0$ 时 $H(x)=1$，$x<0$ 时 $H(x)=0$。此时
$$\int_{-\infty}^{\infty}f(x)\,dH(x)=f(0),$$
这也是第三章第 2 节中出现的 Dirac $\delta$ 函数的另一种表达。关于 (v) 的更多细节见练习 11。

### 4 测度的绝对连续性

第三章讨论的绝对连续性概念的推广，要求把测度的思想扩展到取值可能为正也可能为负的集合函数。我们先描述这一概念。

### 4.1 有符号测度

粗略地说，有符号测度具备测度的所有性质，只是它可以取正值或负值。更确切地说，$\sigma$-代数 $\mathcal M$ 上的有符号测度 $\nu$ 是满足下列条件的映射：

(i) 对所有 $E\in\mathcal M$，集合函数 $\nu$ 取扩展实数值，即 $-\infty<\nu(E)\leq\infty$。

(ii) 若 $\{E_j\}_{j=1}^{\infty}$ 是 $\mathcal M$ 中两两不交的集合列，则
$$\nu\left(\bigcup_{j=1}^{\infty}E_j\right)=\sum_{j=1}^{\infty}\nu(E_j).$$
注意，为了使此性质成立，级数 $\sum_j\nu(E_j)$ 必须与各项的排列次序无关。因此，若 $\nu(\bigcup_jE_j)$ 有限，则该级数绝对收敛。

若去掉表达式中要求 $f$ 非负的假设，就自然得到有符号测度的例子：
$$\nu(E)=\int_Ef\,d\mu,$$
其中 $(X,\mathcal M,\mu)$ 是测度空间，$f$ 是 $\mu$-可测函数。为使 $\nu$ 满足 (i)、(ii)，要求 $f$ 关于 $\mu$ 在扩展意义下“可积”：$\int f^-\,d\mu$ 必须有限，而 $\int f^+\,d\mu$ 可以为无穷大。

给定 $(X,\mathcal M)$ 上的有符号测度 $\nu$，总能找到一个支配 $\nu$ 的（正）测度 $\mu$，即满足
$$\nu(E)\leq\mu(E)\quad\text{对所有 }E\in\mathcal M,$$
并且它还是满足这一性质的“最小”测度。此构造实质上是把第三章中有界变差函数分解为两个递增函数之差的过程抽象化。定义 $\mathcal M$ 上的函数 $|\nu|$，称为 $\nu$ 的全变差：
$$|\nu|(E)=\sup\sum_{j=1}^{\infty}|\nu(E_j)|,$$
上确界取遍 $E$ 的所有划分，即满足 $E=\bigcup_{j=1}^{\infty}E_j$ 的所有可数并，其中 $E_j$ 两两不交且属于 $\mathcal M$。$|\nu|$ 确实具有可加性并不显然，下面的证明将说明这一点。

**命题 4.1**：有符号测度 $\nu$ 的全变差 $|\nu|$ 本身是一个（正）测度，并且满足 $\nu\leq|\nu|$。

*证明*：设 $\{E_j\}_{j=1}^{\infty}$ 是 $\mathcal M$ 中可数个两两不交的集合，令 $E=\bigcup_jE_j$。只须证明
$$
\tag{11}
\sum_j|\nu|(E_j)\leq|\nu|(E),\qquad |\nu|(E)\leq\sum_j|\nu|(E_j).
$$
令 $\alpha_j$ 为满足 $\alpha_j<|\nu|(E_j)$ 的实数。根据定义，每个 $E_j$ 都可写成 $E_j=\bigcup_iF_{i,j}$，其中 $F_{i,j}$ 两两不交、属于 $\mathcal M$，并且
$$
\alpha_j\leq\sum_{i=1}^{\infty}|\nu(F_{i,j})|.
$$
由于 $E=\bigcup_{i,j}F_{i,j}$，有
$$
\sum_j\alpha_j\leq\sum_{j,i}|\nu(F_{i,j})|\leq|\nu|(E).
$$
对 $\alpha_j$ 取上确界，得到第一个不等式。

为证反向不等式，取 $E$ 的任意另一种划分 $\{F_k\}$。固定 $k$，$\{F_k\cap E_j\}_j$ 是 $F_k$ 的划分，故
$$
\sum_k|\nu(F_k)|=\sum_k\left|\sum_j\nu(F_k\cap E_j)\right|.
$$
由于 $\nu$ 是有符号测度，应用三角不等式并注意 $\{F_k\cap E_j\}_k$ 是 $E_j$ 的划分，可得
$$
\begin{aligned}
\sum_k|\nu(F_k)|&\leq\sum_k\sum_j|\nu(F_k\cap E_j)|\\
&=\sum_j\sum_k|\nu(F_k\cap E_j)|\\
&\leq\sum_j|\nu|(E_j).
\end{aligned}
$$
由于 $\{F_k\}$ 是 $E$ 的任意划分，取上确界便得到第二个不等式，证明完毕。$\square$

现在可以把 $\nu$ 写成两个（正）测度之差。为此定义 $\nu$ 的正变差与负变差为
$$\nu^+=\frac12(|\nu|+\nu),\qquad\nu^- =\frac12(|\nu|-\nu).$$

由命题可知，$\nu^+$ 与 $\nu^-$ 都是测度，并且显然有
$$\nu=\nu^+-\nu^-,\qquad |\nu|=\nu^++\nu^-.$$
若某集合 $E$ 满足 $\nu(E)=\infty$，则 $|\nu|(E)=\infty$，并约定 $\nu^-(E)=0$。我们还称有符号测度 $\nu$ 是 $\sigma$-有限的，如果测度 $|\nu|$ 是 $\sigma$-有限的。由于 $\nu\leq|\nu|$ 且 $|-\nu|=|\nu|$，有
$$-|\nu|\leq\nu\leq|\nu|.$$
因此若 $\nu$ 是 $\sigma$-有限的，则 $\nu^+$ 与 $\nu^-$ 也都是 $\sigma$-有限的。

### 4.2 绝对连续性

这里描述定义在同一个 $\sigma$-代数上的两个测度之间可能存在的关系。更具体地，考虑定义在 $\sigma$-代数 $\mathcal M$ 上的两个测度 $\nu$ 与 $\mu$；两种极端情形是

(a) $\nu$ 与 $\mu$ 分别“支撑”在 $X$ 的不同部分。（原文写作 “parts of $\mathcal M$”；按上下文及支撑的定义，此处应指底空间 $X$。）

(b) $\nu$ 的支集是 $\mu$ 的支集中的一个本质部分。

这里说测度 $\nu$ 支撑在集合 $A$ 上，是指对所有 $E\in\mathcal M$ 都有 $\nu(E)=\nu(E\cap A)$。下面的 Lebesgue–Radon–Nikodym 定理将以精确方式说明，任意两个测度之间的关系都是上述两种可能性的组合。

**互相奇异与绝对连续的测度**

若 $(X,\mathcal M)$ 上的两个有符号测度 $\nu$ 与 $\mu$ 存在互不相交的集合 $A,B\in\mathcal M$，使得对所有 $E\in\mathcal M$ 有
$$\nu(E)=\nu(A\cap E)\quad\text{且}\quad\mu(E)=\mu(B\cap E),$$
则称 $\nu$ 与 $\mu$ 互相奇异。因此，$\nu$ 与 $\mu$ 支撑在互不相交的集合上。用记号 $\nu\perp\mu$ 表示它们互相奇异。相对地，若 $\nu$ 是有符号测度、$\mu$ 是 $\mathcal M$ 上的（正）测度，则称 $\nu$ 关于 $\mu$ 绝对连续，如果
$$
\tag{12}
\nu(E)=0\quad\text{只要 }E\in\mathcal M\text{ 且 }\mu(E)=0.
$$
因此，若 $\nu$ 支撑在 $A$ 上，则 $A$ 必须是 $\mu$ 的支集中的本质部分，即 $\mu(A)>0$。用 $\nu\ll\mu$ 表示 $\nu$ 关于 $\mu$ 绝对连续。注意，如果 $\nu$ 与 $\mu$ 互相奇异且 $\nu$ 也关于 $\mu$ 绝对连续，那么 $\nu$ 恒为零。

一个重要例子来自关于 $\mu$ 的积分。确实，若 $f\in L^1(X,\mu)$，或者 $f$ 仅在扩展意义下可积（即 $\int f^-<\infty$，但 $\int f^+$ 可以为无穷大），则由
$$
\tag{13}
\nu(E)=\int_Ef\,d\mu
$$
定义的有符号测度 $\nu$ 关于 $\mu$ 绝对连续。我们用简记 $d\nu=f\,d\mu$ 表示由 (13) 定义的 $\nu$。

这推广了第三章在 $\mathbb R$ 的特殊情形（此时 $\mathcal M$ 是 Lebesgue 可测集，且 $d\mu=dx$ 为 Lebesgue 测度）中出现的绝对连续性概念。事实上，对由 (13) 定义且 $f$ 可积的 $\nu$，我们曾看到，相比 (12) 更强的断言成立：
$$
\tag{14}
\text{对每个 }\epsilon>0\text{，存在 }\delta>0\text{，使得 }\mu(E)<\delta\Longrightarrow|\nu(E)|<\epsilon.
$$
下面的观察澄清一般情形下条件 (12) 与 (14) 的关系。

**命题 4.2**：断言 (14) 蕴含 (12)。反过来，若 $|\nu|$ 是有限测度，则 (12) 蕴含 (14)。

(14) 蕴含 (12) 是显然的，因为 $\mu(E)=0$ 时，对每个 $\epsilon>0$ 都有 $|\nu(E)|<\epsilon$。为证反向蕴含，只须考虑 $\nu$ 为正测度的情形；一般情形将 $\nu$ 换成 $|\nu|$ 即可。假设 (14) 不成立。这表示对某个固定的 $\epsilon>0$，每个 $n$ 都存在可测集 $E_n$，满足 $\mu(E_n)<2^{-n}$，而 $\nu(E_n)\geq\epsilon$。令 $E^*=\limsup_{n\to\infty}E_n=\bigcap_{n=1}^{\infty}E_n^*$，其中 $E_n^*=\bigcup_{k\geq n}E_k$。因为 $\mu(E_n^*)\leq\sum_{k\geq n}2^{-k}=2^{1-n}$，且递减集列 $\{E_k^*\}$ 包含于有限测度集 $E_1^*$，所以 $\mu(E^*)=0$。然而，$\nu(E_n^*)\geq\nu(E_n)\geq\epsilon$，而 $\nu$ 有限，故 $\nu(E^*)=\lim_{n\to\infty}\nu(E_n^*)\geq\epsilon$，矛盾。

完成这些准备后，可以陈述主要结果。它保证 (13) 的逆命题之一；在 $\mathbb R$ 上此定理由 Lebesgue 证明，一般情形下则由 Radon 与 Nikodym 证明。

**定理 4.3（Lebesgue–Radon–Nikodym）**：设 $\mu$ 是测度空间 $(X,\mathcal M)$ 上的 $\sigma$-有限正测度，$\nu$ 是 $\mathcal M$ 上的 $\sigma$-有限有符号测度。则存在唯一的有符号测度 $\nu_a$ 与 $\nu_s$，使得 $\nu_a\ll\mu$、$\nu_s\perp\mu$，并且 $\nu=\nu_a+\nu_s$。此外，测度 $\nu_a$ 具有 $d\nu_a=f\,d\mu$ 的形式，即对某个扩展意义下 $\mu$-可积函数 $f$，
$$\nu_a(E)=\int_Ef(x)\,d\mu(x).$$
由此可知，若 $\nu$ 关于 $\mu$ 绝对连续，则 $d\nu=f\,d\mu$；这一断言可视为第三章定理 3.11 的推广。

这个定理有若干种已知证明。下面给出的证明归功于 von Neumann，其优点是巧妙地运用一个简单的 Hilbert 空间思想。

先考虑 $\nu$ 与 $\mu$ 都是有限正测度的情形。令 $\rho=\nu+\mu$，并考虑 $L^2(X,\rho)$ 上的变换
$$\ell(\psi)=\int_X\psi(x)\,d\nu(x).$$
由 Cauchy–Schwarz 不等式，
$$
\begin{aligned}
|\ell(\psi)|&\leq\int_X|\psi(x)|\,d\nu(x)\leq\int_X|\psi(x)|\,d\rho(x)\\
&\leq\rho(X)^{1/2}\left(\int_X|\psi(x)|^2\,d\rho(x)\right)^{1/2}.
\end{aligned}
$$
所以 $\ell$ 是 $L^2(X,\rho)$ 上的有界线性泛函。但 $L^2(X,\rho)$ 是 Hilbert 空间，故由第四章的 Riesz 表示定理，存在 $g\in L^2(X,\rho)$，使得对所有 $\psi\in L^2(X,\rho)$，
$$
\tag{15}
\int_X\psi(x)\,d\nu(x)=\int_X\psi(x)g(x)\,d\rho(x).
$$
若 $E\in\mathcal M$ 且 $\rho(E)>0$，令 (15) 中的 $\psi=\chi_E$，并回忆 $\nu\leq\rho$，可得
$$0\leq\frac{1}{\rho(E)}\int_Eg(x)\,d\rho(x)\leq1,$$
由此推出关于测度 $\rho$ 几乎处处有 $0\leq g(x)\leq1$。事实上，对所有 $E\in\mathcal M$ 都有 $\int_Eg(x)\,d\rho(x)\geq0$，蕴含 $g(x)\geq0$ 几乎处处；同理，对所有 $E$ 都有 $\int_E(1-g(x))\,d\rho(x)\geq0$，保证 $g(x)\leq1$ 几乎处处。因此不影响恒等式 (15)，可设对所有 $x$ 都有 $0\leq g(x)\leq1$。将 (15) 改写为
$$
\tag{16}
\int_X\psi(1-g)\,d\nu=\int_X\psi g\,d\mu.
$$

考虑两个集合
$$A=\{x\in X:0\leq g(x)<1\}\quad\text{与}\quad B=\{x\in X:g(x)=1\},$$
并在 $\mathcal M$ 上定义两个测度
$$\nu_a(E)=\nu(A\cap E),\qquad\nu_s(E)=\nu(B\cap E).$$
要看出 $\nu_s\perp\mu$，只须注意在 (16) 中取 $\psi=\chi_B$，便得
$$0=\int\chi_B\,d\mu=\mu(B).$$
最后在 (16) 中取 $\psi=\chi_E(1+g+\cdots+g^n)$，得到
$$
\tag{17}
\int_E(1-g^{n+1})\,d\nu=\int_Eg(1+\cdots+g^n)\,d\mu.
$$
在 $B$ 上，$(1-g^{n+1})(x)=0$；在 $A$ 上，$(1-g^{n+1})(x)\to1$。由控制收敛定理，(17) 左边趋于 $\nu(A\cap E)=\nu_a(E)$。另一方面，$1+g+\cdots+g^n$ 趋于 $1/(1-g)$，故取极限得到
$$\nu_a(E)=\int_Ef\,d\mu,\qquad f=\frac{g}{1-g}.$$
注意 $f\in L^1(X,\mu)$，因为 $\nu_a(X)\leq\nu(X)<\infty$。

若 $\mu$ 与 $\nu$ 是 $\sigma$-有限正测度，显然可找到集合 $E_j\in\mathcal M$，使 $X=\bigcup_jE_j$，且对每个 $j$，$\mu(E_j)<\infty$、$\nu(E_j)<\infty$。将这个覆盖依次作差集化后，可设这些集合两两不交。（原文未写出这一步；若 $E_j$ 不交，后续的测度与密度求和会重复计数。）下文选取的各个密度 $f_j$ 均在相应的 $E_j^c$ 上取零。定义 $\mathcal M$ 上的有限正测度
$$\mu_j(E)=\mu(E\cap E_j),\qquad\nu_j(E)=\nu(E\cap E_j).$$
对每个 $j$，可写成 $\nu_j=\nu_{j,a}+\nu_{j,s}$，其中 $\nu_{j,s}\perp\mu_j$，且 $\nu_{j,a}=f_j\,d\mu_j$。于是只须令
$$f=\sum_jf_j,\qquad\nu_s=\sum_j\nu_{j,s},\qquad\nu_a=\sum_j\nu_{j,a}.$$
最后，若 $\nu$ 是有符号测度，就分别对 $\nu$ 的正变差和负变差应用上述论证。

为证分解的唯一性，假设还有 $\nu=\nu'_a+\nu'_s$，其中 $\nu'_a\ll\mu$ 且 $\nu'_s\perp\mu$。则
$$\nu_a-\nu'_a=\nu'_s-\nu_s.$$
左边关于 $\mu$ 绝对连续，右边与 $\mu$ 奇异。因此两边都为零，定理得证。$\square$
