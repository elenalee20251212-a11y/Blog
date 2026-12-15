---
title: Real Analysis 第一章 3 可测集与 Lebesgue 测度及 4 可测函数
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 2
---

# 1 测度论

## 3 可测集与 Lebesgue 测度

可测性的概念从 $\mathbb{R}^d$ 的子集中选出一类集合，使外测度在这类集合上满足我们希望的全部性质，包括对于不交并的可加性，事实上还有可数可加性。

可测性有许多不同定义，最终都彼此等价。其中最简单、最直观的也许是下面这个：若对于任意 $\epsilon>0$，都存在开集 $O$，使得 $E\subset O$ 且$$m_*(O-E)\le\epsilon,$$则称 $\mathbb{R}^d$ 的子集 $E$ 是 **Lebesgue 可测**的，简称**可测**。应将这个定义与对所有集合 $E$ 都成立的观察 3 作比较。

若 $E$ 可测，其 **Lebesgue 测度**，或简称**测度**，定义为$$m(E)=m_*(E).$$显然，Lebesgue 测度继承了外测度在观察 1—5 中的全部性质。

由定义立即得到：

**性质 1**：$\mathbb{R}^d$ 中的每个开集都可测。

我们现在的目标是进一步整理可测集的各种性质，特别是证明可测集类对于集合论中的可数并、可数交和取补运算具有良好的封闭性。

**性质 2**：若 $m_*(E)=0$，则 $E$ 可测。特别地，外测度为零的集合的任意子集 $F$ 都可测。

由外测度的观察 3，对每个 $\epsilon>0$，存在开集 $O$，满足 $E\subset O$ 且 $m_*(O)\le\epsilon$。由于 $O-E\subset O$，单调性给出 $m_*(O-E)\le\epsilon$，得证。

由这个性质可知，例 6 中的 Cantor 集 $C$ 可测且测度为零。

**性质 3**：可数个可测集的并仍可测。

设 $E=\bigcup_{j=1}^{\infty}E_j$，每个 $E_j$ 都可测。给定 $\epsilon>0$，对每个 $j$，可以选取开集 $O_j$，使得 $E_j\subset O_j$ 且 $m_*(O_j-E_j)\le\epsilon/2^j$。于是 $O=\bigcup_{j=1}^{\infty}O_j$ 是开集，$E\subset O$，并且 $O-E\subset\bigcup_{j=1}^{\infty}(O_j-E_j)$。由外测度的单调性与次可加性，$$m_*(O-E)\le\sum_{j=1}^{\infty}m_*(O_j-E_j)\le\epsilon.$$

**性质 4**：闭集可测。

首先，只需证明紧集可测。因为任意闭集 $F$ 都可以写成紧集的并，例如 $F=\bigcup_{k=1}^{\infty}(F\cap B_k)$，其中 $B_k$ 是以原点为中心、半径为 $k$ 的闭球，然后应用性质 3 即可。

因此，设 $F$ 是紧集，特别地 $m_*(F)<\infty$，并取 $\epsilon>0$。由观察 3，可选开集 $O$，满足 $F\subset O$ 且 $m_*(O)\le m_*(F)+\epsilon$。由于 $F$ 闭，$O-F$ 是开集；由定理 1.4，可以将其写成可数个几乎不交的正方体的并：$$O-F=\bigcup_{j=1}^{\infty}Q_j.$$

固定 $N$，有限并 $K=\bigcup_{j=1}^NQ_j$ 是紧集，因此 $d(K,F)>0$，这一小事实将在下面的引理中单独证明。由于 $K\cup F\subset O$，外测度的观察 1、4、5 给出$$\begin{aligned}m_*(O)&\ge m_*(F)+m_*(K)\\&=m_*(F)+\sum_{j=1}^Nm_*(Q_j).\end{aligned}$$

故 $\sum_{j=1}^Nm_*(Q_j)\le m_*(O)-m_*(F)\le\epsilon$。令 $N\to\infty$，这个不等式仍成立。最后利用外测度的次可加性，得到$$m_*(O-F)\le\sum_{j=1}^{\infty}m_*(Q_j)\le\epsilon,$$得证。

为使上述论证完整，暂时插入下面的引理。

**引理 3.1**：若 $F$ 闭，$K$ 紧，且二者不交，则 $d(F,K)>0$。

*证明*：由于 $F$ 闭，对每个 $x\in K$，存在 $\delta_x>0$ 使 $d(x,F)>3\delta_x$。由于 $\bigcup_{x\in K}B_{2\delta_x}(x)$ 覆盖紧集 $K$，可以选出有限子覆盖，记作 $\bigcup_{j=1}^NB_{2\delta_j}(x_j)$。令 $\delta=\min(\delta_1,\ldots,\delta_N)$，则必有 $d(K,F)\ge\delta>0$。事实上，若 $x\in K$、$y\in F$，则对某个 $j$ 有 $|x_j-x|\le2\delta_j$，而按照构造，$|y-x_j|\ge3\delta_j$。因此$$|y-x|\ge|y-x_j|-|x_j-x|\ge3\delta_j-2\delta_j\ge\delta.$$引理得证。$\square$

**性质 5**：可测集的补集可测。

若 $E$ 可测，则对每个正整数 $n$，可选开集 $O_n$，使 $E\subset O_n$ 且 $m_*(O_n-E)\le1/n$。补集 $O_n^c$ 是闭集，因而可测；由性质 3，$S=\bigcup_{n=1}^{\infty}O_n^c$ 也可测。注意 $S\subset E^c$，并且$$E^c-S\subset O_n-E,$$所以对所有 $n$ 都有 $m_*(E^c-S)\le1/n$。因此 $m_*(E^c-S)=0$，由性质 2，$E^c-S$ 可测。于是 $E^c$ 是两个可测集 $S$ 与 $E^c-S$ 的并，因而可测。

**性质 6**：可数个可测集的交仍可测。

这是性质 3 和 5 的结果，因为$$\bigcap_{j=1}^{\infty}E_j=\left(\bigcup_{j=1}^{\infty}E_j^c\right)^c.$$

由此可见，可测集族对于熟悉的集合论运算封闭。这里证明的远不只是对有限并和有限交的封闭性，而是对可数并和可数交的封闭性。在分析学中，从有限运算到无限运算的这一过渡至关重要。不过，必须强调：对于可测集，不能任意进行不可数并或不可数交运算！

**定理 3.2**：若 $E_1,E_2,\ldots$ 是两两不交的可测集，且 $E=\bigcup_{j=1}^{\infty}E_j$，则$$m(E)=\sum_{j=1}^{\infty}m(E_j).$$

*证明*：首先进一步假定每个 $E_j$ 有界。对每个 $j$，将可测性定义用于 $E_j^c$，可在 $E_j$ 中选取闭子集 $F_j$，使得 $m_*(E_j-F_j)\le\epsilon/2^j$。固定 $N$，集合 $F_1,\ldots,F_N$ 都紧且两两不交，所以 $m(\bigcup_{j=1}^NF_j)=\sum_{j=1}^Nm(F_j)$。由于 $\bigcup_{j=1}^NF_j\subset E$，必有$$m(E)\ge\sum_{j=1}^Nm(F_j)\ge\sum_{j=1}^Nm(E_j)-\epsilon.$$

令 $N\to\infty$，再利用 $\epsilon$ 的任意性，得到$$m(E)\ge\sum_{j=1}^{\infty}m(E_j).$$反向不等式总是成立，因为有观察 2 的次可加性，所以每个 $E_j$ 有界的情形得证。

对于一般情形，选取一列递增到 $\mathbb{R}^d$ 的正方体 $\{Q_k\}_{k=1}^{\infty}$，即对所有 $k\ge1$ 都有 $Q_k\subset Q_{k+1}$，且 $\bigcup_{k=1}^{\infty}Q_k=\mathbb{R}^d$。令 $S_1=Q_1$，$S_k=Q_k-Q_{k-1}$，$k\ge2$。定义可测集 $E_{j,k}=E_j\cap S_k$，则$$E=\bigcup_{j,k}E_{j,k}.$$

上述并是不交并，每个 $E_{j,k}$ 都有界。此外，$E_j=\bigcup_{k=1}^{\infty}E_{j,k}$ 也是不交并。综合这些事实，运用已证明的结论，得到$$m(E)=\sum_{j,k}m(E_{j,k})=\sum_j\sum_km(E_{j,k})=\sum_jm(E_j).$$ $\square$

至此，Lebesgue 测度在可测集上的可数可加性已经建立。这个结果在以下三者之间建立了必要的联系：

- 外测度所给出的初步体积概念。
- 更为精细的可测集概念。
- 对这些集合所允许进行的可数无限运算。

为简洁地表述进一步的推论，作两个定义。若 $E_1,E_2,\ldots$ 是 $\mathbb{R}^d$ 的一列子集，对所有 $k$ 都有 $E_k\subset E_{k+1}$，且 $E=\bigcup_{k=1}^{\infty}E_k$，就说它们递增到 $E$，记作 $E_k\nearrow E$。类似地，若对所有 $k$ 都有 $E_k\supset E_{k+1}$，且 $E=\bigcap_{k=1}^{\infty}E_k$，就说它们递减到 $E$，记作 $E_k\searrow E$。

**推论 3.3**：设 $E_1,E_2,\ldots$ 是 $\mathbb{R}^d$ 的可测子集。

- (i) 若 $E_k\nearrow E$，则 $m(E)=\lim_{N\to\infty}m(E_N)$。
- (ii) 若 $E_k\searrow E$，且对某个 $k$ 有 $m(E_k)<\infty$，则$$m(E)=\lim_{N\to\infty}m(E_N).$$

*证明*：对第一部分，令 $G_1=E_1$、$G_2=E_2-E_1$，一般地，对 $k\ge2$ 令 $G_k=E_k-E_{k-1}$。按照构造，各 $G_k$ 可测、两两不交，且 $E=\bigcup_{k=1}^{\infty}G_k$。于是$$m(E)=\sum_{k=1}^{\infty}m(G_k)=\lim_{N\to\infty}\sum_{k=1}^Nm(G_k)=\lim_{N\to\infty}m\left(\bigcup_{k=1}^NG_k\right).$$由于 $\bigcup_{k=1}^NG_k=E_N$，即得所需极限。

对第二部分，显然可假设 $m(E_1)<\infty$。对每个 $k$，令 $G_k=E_k-E_{k+1}$，则$$E_1=E\cup\bigcup_{k=1}^{\infty}G_k$$是可测集的不交并。因此$$\begin{aligned}m(E_1)&=m(E)+\lim_{N\to\infty}\sum_{k=1}^{N-1}\bigl(m(E_k)-m(E_{k+1})\bigr)\\&=m(E)+m(E_1)-\lim_{N\to\infty}m(E_N).\end{aligned}$$由于 $m(E_1)<\infty$，得到 $m(E)=\lim_{N\to\infty}m(E_N)$。$\square$

注意，若没有某个 $m(E_k)<\infty$ 的假设，第二个结论可能失败。一个简单的例子是对所有 $n$ 都令 $E_n=(n,\infty)\subset\mathbb{R}$。

下面的结果通过可测集与开集、闭集之间的关系，揭示其重要的几何与分析性质。其要点在于：任意可测集都可以由包含它的开集良好地逼近，也可以由它所包含的闭集良好地逼近。

**定理 3.4**：设 $E$ 是 $\mathbb{R}^d$ 的可测子集。则对每个 $\epsilon>0$：

- (i) 存在开集 $O$，使得 $E\subset O$ 且 $m(O-E)\le\epsilon$。
- (ii) 存在闭集 $F$，使得 $F\subset E$ 且 $m(E-F)\le\epsilon$。
- (iii) 若 $m(E)$ 有限，则存在紧集 $K$，使得 $K\subset E$ 且 $m(E-K)\le\epsilon$。
- (iv) 若 $m(E)$ 有限，则存在闭正方体的有限并 $F=\bigcup_{j=1}^NQ_j$，使得$$m(E\triangle F)\le\epsilon.$$

记号 $E\triangle F$ 表示 $E$ 与 $F$ 的**对称差**，定义为 $E\triangle F=(E-F)\cup(F-E)$，由恰好属于 $E$、$F$ 之一的点组成。

*证明*：(i) 正是可测性的定义。对于 (ii)，由于 $E^c$ 可测，存在开集 $O$，使得 $E^c\subset O$ 且 $m(O-E^c)\le\epsilon$。令 $F=O^c$，则 $F$ 闭，$F\subset E$，且 $E-F=O-E^c$，故 $m(E-F)\le\epsilon$。

对 (iii)，先选闭集 $F$，使 $F\subset E$ 且 $m(E-F)\le\epsilon/2$。对每个 $n$，令 $B_n$ 为以原点为中心、半径为 $n$ 的闭球，并定义紧集 $K_n=F\cap B_n$。则可测集序列 $E-K_n$ 递减到 $E-F$；由于 $m(E)<\infty$，当 $n$ 充分大时有 $m(E-K_n)\le\epsilon$。

对最后一部分，选取一族闭正方体 $\{Q_j\}_{j=1}^{\infty}$，使得$$E\subset\bigcup_{j=1}^{\infty}Q_j,\qquad\sum_{j=1}^{\infty}|Q_j|\le m(E)+\epsilon/2.$$

由于 $m(E)<\infty$，级数收敛，存在 $N>0$，使得 $\sum_{j=N+1}^{\infty}|Q_j|<\epsilon/2$。令 $F=\bigcup_{j=1}^NQ_j$，则$$\begin{aligned}m(E\triangle F)&=m(E-F)+m(F-E)\\&\le m\left(\bigcup_{j=N+1}^{\infty}Q_j\right)+m\left(\left(\bigcup_{j=1}^{\infty}Q_j\right)-E\right)\\&\le\sum_{j=N+1}^{\infty}|Q_j|+\sum_{j=1}^{\infty}|Q_j|-m(E)\\&\le\epsilon.\end{aligned}$$ $\square$

### Lebesgue 测度的不变性

$\mathbb{R}^d$ 中 Lebesgue 测度的一个关键性质是平移不变性：若 $E$ 可测、$h\in\mathbb{R}^d$，则集合 $E_h=E+h=\{x+h:x\in E\}$ 也可测，且 $m(E+h)=m(E)$。先注意到，当 $E$ 是正方体时这一结论成立；再由第 2 节 $m_*$ 的定义，推广到任意集合 $E$ 的外测度，得到 $m_*(E_h)=m_*(E)$。为在 $E$ 可测的假设下证明 $E_h$ 可测，注意到：若 $O$ 开，$O\supset E$，且 $m_*(O-E)<\epsilon$，则 $O_h$ 开，$O_h\supset E_h$，且 $m_*(O_h-E_h)<\epsilon$。

同样可以证明 Lebesgue 测度对于伸缩的相对不变性。设 $\delta>0$，记 $\delta E=\{\delta x:x\in E\}$。则只要 $E$ 可测，$\delta E$ 也可测，且 $m(\delta E)=\delta^dm(E)$。Lebesgue 测度的反射不变性也很容易看出：若 $E$ 可测，则 $-E=\{-x:x\in E\}$ 可测，且 $m(-E)=m(E)$。

关于 Lebesgue 测度的其他不变性，参见练习 7、8 以及第二章问题 4。

### $\sigma$-代数与 Borel 集

一个集合的 **$\sigma$-代数**是 $\mathbb{R}^d$ 的一个子集族，它对于可数并、可数交和取补运算封闭。

$\mathbb{R}^d$ 的全体子集当然构成一个 $\sigma$-代数。一个更有意义、也更切题的例子是 $\mathbb{R}^d$ 的全体可测集；刚才已经证明，它们构成 $\sigma$-代数。

另一个在分析学中至关重要的 $\sigma$-代数是 $\mathbb{R}^d$ 上的 **Borel $\sigma$-代数**，记作 $\mathcal{B}_{\mathbb{R}^d}$，定义为包含全部开集的最小 $\sigma$-代数。这个 $\sigma$-代数中的元素称为 **Borel 集**。

只有在明确“最小”的含义，并证明这样的 $\sigma$-代数存在且唯一之后，这个定义才有意义。“最小”的意思是：若 $\mathcal{S}$ 是任何包含 $\mathbb{R}^d$ 中全部开集的 $\sigma$-代数，则必有 $\mathcal{B}_{\mathbb{R}^d}\subset\mathcal{S}$。任意多个、不必可数多个 $\sigma$-代数的交仍是 $\sigma$-代数，因此可以把 $\mathcal{B}_{\mathbb{R}^d}$ 定义为所有包含开集的 $\sigma$-代数的交。这就证明了其存在性与唯一性。

由于开集可测，Borel $\sigma$-代数包含在可测集的 $\sigma$-代数中。自然会问：这个包含关系是否严格？也就是说，是否存在 Lebesgue 可测、却不是 Borel 集的集合？答案是肯定的，参见练习 35。

从 Borel 集的角度来看，Lebesgue 可测集形成的是 Borel $\sigma$-代数的**完备化**，即添入所有零测 Borel 集的全部子集。这是下面推论 3.5 的直接结果。

开集和闭集是最简单的 Borel 集。从它们出发，可以试着按复杂程度列举 Borel 集。接下来是可数个开集的交，这样的集合称为 **$G_\delta$ 集**。也可以考虑它们的补集，即可数个闭集的并，称为 **$F_\sigma$ 集**。记号 $G_\delta$ 源自德语 Gebiete 与 Durchschnitt，$F_\sigma$ 源自法语 fermé 与 somme。

**推论 3.5**：$\mathbb{R}^d$ 的子集 $E$ 可测：

- (i) 当且仅当 $E$ 与某个 $G_\delta$ 集相差一个零测集。
- (ii) 当且仅当 $E$ 与某个 $F_\sigma$ 集相差一个零测集。

*证明*：若满足 (i) 或 (ii)，则 $E$ 显然可测，因为 $F_\sigma$ 集、$G_\delta$ 集以及零测集都可测。

反过来，若 $E$ 可测，则对每个整数 $n\ge1$，可选开集 $O_n$，使得 $E\subset O_n$ 且 $m(O_n-E)\le1/n$。于是 $S=\bigcap_{n=1}^{\infty}O_n$ 是包含 $E$ 的 $G_\delta$ 集，并且对所有 $n$ 都有 $S-E\subset O_n-E$。因此 $m(S-E)\le1/n$ 对所有 $n$ 成立，故 $S-E$ 的外测度为零，因而可测。

对于第二个结论，只需将定理 3.4(ii) 用于 $\epsilon=1/n$，再对得到的闭集取并。$\square$

### 不可测集的构造

$\mathbb{R}^d$ 的所有子集是否都可测？下面在 $d=1$ 时构造 $\mathbb{R}$ 的一个不可测子集，回答这一问题。根据下一章的命题 3.4，$\mathbb{R}$ 中存在这样的集合，也蕴含每个 $\mathbb{R}^d$ 中都存在相应的不可测子集。因此，一个令人满意的测度理论不能涵盖 $\mathbb{R}$ 的全体子集。

不可测集 $\mathcal{N}$ 的构造使用选择公理，并依赖于 $[0,1]$ 中实数之间的一个简单等价关系。当 $x-y$ 是有理数时，记 $x\sim y$。这确实是等价关系，因为：

- 对每个 $x\in[0,1]$，都有 $x\sim x$。
- 若 $x\sim y$，则 $y\sim x$。
- 若 $x\sim y$ 且 $y\sim z$，则 $x\sim z$。

任意两个等价类或者不交，或者相同，而 $[0,1]$ 是所有等价类的不交并，记作$$[0,1]=\bigcup_\alpha E_\alpha.$$

从每个 $E_\alpha$ 中恰好选取一个元素 $x_\alpha$，令 $\mathcal{N}=\{x_\alpha\}$。这一看似显然的步骤还需进一步说明，我们将在证明下面的定理之后再讨论。

**定理 3.6**：集合 $\mathcal{N}$ 不可测。

*证明*：用反证法，假定 $\mathcal{N}$ 可测。把 $[-1,1]$ 中的全部有理数列为 $\{r_k\}_{k=1}^{\infty}$，考虑平移集合$$\mathcal{N}_k=\mathcal{N}+r_k.$$

我们断言，各 $\mathcal{N}_k$ 两两不交，且$$[0,1]\subset\bigcup_{k=1}^{\infty}\mathcal{N}_k\subset[-1,2].\quad (4)$$

为证明不交性，若 $k\ne k'$，且 $\mathcal{N}_k\cap\mathcal{N}_{k'}$ 非空，则存在 $\alpha,\beta$，使 $x_\alpha+r_k=x_\beta+r_{k'}$，其中 $r_k\ne r_{k'}$。于是$$x_\alpha-x_\beta=r_{k'}-r_k.$$

因此 $\alpha\ne\beta$，而 $x_\alpha-x_\beta$ 是有理数，故 $x_\alpha\sim x_\beta$，这与 $\mathcal{N}$ 在每个等价类中只含一个代表元矛盾。

第二个包含关系显然，因为按照构造，每个 $\mathcal{N}_k$ 都包含于 $[-1,2]$。最后，若 $x\in[0,1]$，则对某个 $\alpha$ 有 $x\sim x_\alpha$，从而对某个 $k$ 有 $x-x_\alpha=r_k$。因此 $x\in\mathcal{N}_k$，第一个包含关系也成立。

现在完成定理的证明。如果 $\mathcal{N}$ 可测，每个 $\mathcal{N}_k$ 都可测。由于 $\bigcup_{k=1}^{\infty}\mathcal{N}_k$ 是不交并，由 (4) 得到$$1\le\sum_{k=1}^{\infty}m(\mathcal{N}_k)\le3.$$

每个 $\mathcal{N}_k$ 都是 $\mathcal{N}$ 的平移，故 $m(\mathcal{N}_k)=m(\mathcal{N})$。于是$$1\le\sum_{k=1}^{\infty}m(\mathcal{N})\le3.$$这就是所需矛盾，因为 $m(\mathcal{N})=0$ 和 $m(\mathcal{N})>0$ 都不可能。$\square$

### 选择公理

集合 $\mathcal{N}$ 能够如此构造，基于下面的一般命题：

- 设 $E$ 是一个集合，$\{E_\alpha\}$ 是 $E$ 的一族非空子集；不假定指标集可数。则存在函数 $\alpha\mapsto x_\alpha$，称为“选择函数”，使得对所有 $\alpha$ 都有 $x_\alpha\in E_\alpha$。

这一一般形式的断言称为**选择公理**。它至少隐含地出现在许多数学证明中，但因为看起来直观而不言自明，其重要性起初并未得到认识。人们最初意识到其重要性，是因为用它证明了 Cantor 的著名断言：**良序原理**。这一命题有时也称为“超限归纳法”，可以如下表述。

若集合 $E$ 上存在二元关系 $\le$，满足以下条件，就称 $E$ 是**线性有序**的：

- (a) 对所有 $x\in E$，有 $x\le x$。
- (b) 若 $x,y\in E$ 且 $x\ne y$，则 $x\le y$ 与 $y\le x$ 中恰有一个成立。
- (c) 若 $x\le y$ 且 $y\le z$，则 $x\le z$。

若 $E$ 可以赋予线性序，使得每个非空子集 $A\subset E$ 在该序下都有最小元素，即存在 $x_0\in A$，对每个其他的 $x\in A$ 都有 $x_0\le x$，就称 $E$ **可以良序化**。

一个简单的良序集例子是带通常顺序的正整数集 $\mathbb{Z}^+$。$\mathbb{Z}^+$ 是良序集这一事实，是通常的有限归纳原理的一个基本组成部分。更一般地，良序原理断言：

- 任意集合 $E$ 都可以良序化。

事实上，良序原理蕴含选择公理几乎是显然的：将 $E$ 良序化，再选择 $E_\alpha$ 的最小元素作为 $x_\alpha$，就构造出所需的选择函数。反过来，选择公理也蕴含良序原理，但这不那么容易证明。关于选择公理的另一等价形式，参见问题 6。

我们沿用通常做法，假定选择公理成立，因而也假定良序原理成立。可以证明，在集合论公理的一种适当表述下，选择公理独立于其他公理，所以可以自由地接受它。不过，尽管选择公理似乎不言自明，良序原理却很快会导出一些令人困惑的结论：只需花一点时间想象实数集的良序究竟可能是什么样子，就能体会到这一点！

## 4 可测函数

有了可测集的概念，现在转向积分理论的核心对象：可测函数。

起点是集合 $E$ 的**特征函数**，定义为$$\chi_E(x)=\begin{cases}1,&x\in E,\\0,&x\notin E.\end{cases}$$

下一步是引入构建积分理论的基本函数。对于 Riemann 积分，这实际上就是**阶梯函数**类，每个阶梯函数是一个有限和$$f=\sum_{k=1}^Na_k\chi_{R_k},\quad (5)$$其中每个 $R_k$ 是矩形，$a_k$ 是常数。

然而，Lebesgue 积分需要更一般的概念，下一章会看到这一点。一个**简单函数**是有限和$$f=\sum_{k=1}^Na_k\chi_{E_k},\quad (6)$$其中每个 $E_k$ 都是有限测度的可测集，$a_k$ 是常数。

### 4.1 定义与基本性质

先只考虑 $\mathbb{R}^d$ 上的实值函数 $f$，但允许它取无穷值 $+\infty$ 和 $-\infty$，即 $f(x)$ 属于扩充实数，满足$$-\infty\le f(x)\le\infty.$$

若对所有 $x$ 都有 $-\infty<f(x)<\infty$，就称 $f$ **处处取有限值**。在随后的理论及其许多应用中，函数取无穷值的点通常至多构成一个零测集。

定义在 $\mathbb{R}^d$ 的可测子集 $E$ 上的函数 $f$ 称为**可测函数**，如果对所有 $a\in\mathbb{R}$，集合$$f^{-1}([-\infty,a))=\{x\in E:f(x)<a\}$$都可测。为简化记号，在不会混淆时，常将 $\{x\in E:f(x)<a\}$ 简写为 $\{f<a\}$。

可测函数有许多等价定义。例如，可以改为要求闭区间的原像可测。事实上，要证明 $f$ 可测当且仅当对每个 $a$，$\{x:f(x)\le a\}=\{f\le a\}$ 可测，只需注意：一个方向由$$\{f\le a\}=\bigcap_{k=1}^{\infty}\{f<a+1/k\}$$以及可测集的可数交可测得到；另一个方向则由$$\{f<a\}=\bigcup_{k=1}^{\infty}\{f\le a-1/k\}$$得到。

类似地，$f$ 可测当且仅当对每个 $a$，$\{f\ge a\}$ 可测，也当且仅当对每个 $a$，$\{f>a\}$ 可测。前者直接来自定义和 $\{f\ge a\}$ 是 $\{f<a\}$ 的补集这一事实；后者来自刚才的结论和 $\{f\le a\}=\{f>a\}^c$。因此，如果 $f$ 可测，$-f$ 也可测。

同样可以证明，如果 $f$ 处处取有限值，那么 $f$ 可测当且仅当对每个 $a,b\in\mathbb{R}$，集合 $\{a<f<b\}$ 可测。任意选用严格不等号或非严格不等号的组合，都有类似结论。例如，处处取有限值的 $f$ 可测，当且仅当对所有 $a,b\in\mathbb{R}$，$\{a\le f<b\}$ 可测。同样的论证给出：

**性质 1**：处处取有限值的函数 $f$ 可测，当且仅当对每个开集 $O$，$f^{-1}(O)$ 可测；也当且仅当对每个闭集 $F$，$f^{-1}(F)$ 可测。

若再假定 $f^{-1}(\infty)$ 和 $f^{-1}(-\infty)$ 都可测，这个性质也适用于取扩充实数值的函数。

**性质 2**：若 $f$ 在 $\mathbb{R}^d$ 上连续，则 $f$ 可测。若 $f$ 可测且处处取有限值，$\Phi$ 连续，则 $\Phi\circ f$ 可测。

事实上，$\Phi$ 连续，所以 $\Phi^{-1}((-\infty,a))$ 是一个开集 $O$，于是 $(\Phi\circ f)^{-1}((-\infty,a))=f^{-1}(O)$ 可测。

不过，应当注意：即使 $f$ 可测、$\Phi$ 连续，$f\circ\Phi$ 一般也未必可测，参见练习 35。

**性质 3**：设 $\{f_n\}_{n=1}^{\infty}$ 是可测函数序列，则$$\sup_nf_n(x),\qquad\inf_nf_n(x),\qquad\limsup_{n\to\infty}f_n(x),\qquad\liminf_{n\to\infty}f_n(x)$$都是可测函数。

为证明 $\sup_nf_n$ 可测，只需注意 $\{\sup_nf_n>a\}=\bigcup_n\{f_n>a\}$。这也给出 $\inf_nf_n(x)$ 的结论，因为它等于 $-\sup_n(-f_n(x))$。上极限与下极限的结论则来自$$\limsup_{n\to\infty}f_n(x)=\inf_k\left\{\sup_{n\ge k}f_n(x)\right\},\qquad\liminf_{n\to\infty}f_n(x)=\sup_k\left\{\inf_{n\ge k}f_n(x)\right\}.$$

**性质 4**：若 $\{f_n\}_{n=1}^{\infty}$ 是一列可测函数，且$$\lim_{n\to\infty}f_n(x)=f(x),$$则 $f$ 可测。

因为 $f(x)=\limsup_{n\to\infty}f_n(x)=\liminf_{n\to\infty}f_n(x)$，这是性质 3 的推论。

**性质 5**：若 $f$ 和 $g$ 可测，则：

- (i) 整数次幂 $f^k$，$k\ge1$，可测。
- (ii) 若 $f$ 和 $g$ 都处处取有限值，则 $f+g$ 与 $fg$ 可测。

对 (i)，只需注意：若 $k$ 为奇数，则 $\{f^k>a\}=\{f>a^{1/k}\}$；若 $k$ 为偶数且 $a\ge0$，则 $\{f^k>a\}=\{f>a^{1/k}\}\cup\{f<-a^{1/k}\}$。

对 (ii)，先由$$\{f+g>a\}=\bigcup_{r\in\mathbb{Q}}\bigl(\{f>a-r\}\cap\{g>r\}\bigr)$$看出 $f+g$ 可测，其中 $\mathbb{Q}$ 表示有理数集。最后，由此前的结果和恒等式$$fg=\frac14\bigl[(f+g)^2-(f-g)^2\bigr],$$可知 $fg$ 可测。

若定义在集合 $E$ 上的两个函数 $f$、$g$ 满足集合 $\{x\in E:f(x)\ne g(x)\}$ 的测度为零，就称它们**几乎处处相等**，记作$$f(x)=g(x)\qquad\text{a.e. }x\in E,$$有时简写为 $f=g$ a.e.。更一般地，如果某个性质或断言除一个零测集之外处处成立，就说它**几乎处处**成立，缩写为 a.e.。

容易看出，若 $f$ 可测且 $f=g$ a.e.，则 $g$ 可测。这直接来自 $\{f<a\}$ 与 $\{g<a\}$ 只相差一个零测集这一事实。而且，上述所有性质中的条件，都可以放宽为几乎处处成立。例如，若 $\{f_n\}_{n=1}^{\infty}$ 是可测函数序列，且$$\lim_{n\to\infty}f_n(x)=f(x)\qquad\text{a.e.},$$则 $f$ 可测。

注意，若 $f$、$g$ 仅在可测子集 $E\subset\mathbb{R}^d$ 上几乎处处有定义，则 $f+g$ 与 $fg$ 只能定义在 $f$、$g$ 的定义域之交上。两个零测集的并仍为零测集，因此 $f+g$ 在 $E$ 上几乎处处有定义。概括如下。

**性质 6**：设 $f$ 可测，且对几乎所有 $x$ 都有 $f(x)=g(x)$，则 $g$ 可测。

由此，性质 5(ii) 在 $f$、$g$ 几乎处处取有限值时仍成立。

### 4.2 用简单函数或阶梯函数逼近

本节的定理性质相近，都进一步揭示可测函数的结构。先用简单函数逐点逼近非负可测函数。

**定理 4.1**：设 $f$ 是 $\mathbb{R}^d$ 上的非负可测函数，则存在递增的非负简单函数序列 $\{\varphi_k\}_{k=1}^{\infty}$，逐点收敛于 $f$，即$$\varphi_k(x)\le\varphi_{k+1}(x),\qquad\lim_{k\to\infty}\varphi_k(x)=f(x),\quad\text{对所有 }x.$$

*证明*：首先作截断。对 $N\ge1$，令 $Q_N$ 是以原点为中心、边长为 $N$ 的正方体。定义$$F_N(x)=\begin{cases}f(x),&x\in Q_N\text{ 且 }f(x)\le N,\\N,&x\in Q_N\text{ 且 }f(x)>N,\\0,&\text{其他情形}.\end{cases}$$

当 $N\to\infty$ 时，对所有 $x$ 都有 $F_N(x)\to f(x)$。现将 $F_N$ 的值域 $[0,N]$ 作如下划分：固定 $N,M\ge1$，令$$E_{\ell,M}=\left\{x\in Q_N:\frac{\ell}{M}<F_N(x)\le\frac{\ell+1}{M}\right\},\qquad0\le\ell<NM.$$

于是可以构造$$F_{N,M}(x)=\sum_\ell\frac{\ell}{M}\chi_{E_{\ell,M}}(x).$$每个 $F_{N,M}$ 都是简单函数，并对所有 $x$ 满足 $0\le F_N(x)-F_{N,M}(x)\le1/M$。取 $N=M=2^k$，其中 $k\ge1$ 为整数，令 $\varphi_k=F_{2^k,2^k}$，则对所有 $x$ 都有 $0\le F_M(x)-\varphi_k(x)\le1/2^k$，序列 $\{\varphi_k\}$ 递增，满足全部要求。$\square$

只要允许极限取 $+\infty$，这一结果也适用于取扩充实数值的非负函数。现在去掉 $f$ 非负的假设，并且也允许扩充极限 $-\infty$。

**定理 4.2**：设 $f$ 在 $\mathbb{R}^d$ 上可测，则存在简单函数序列 $\{\varphi_k\}_{k=1}^{\infty}$，满足$$|\varphi_k(x)|\le|\varphi_{k+1}(x)|,\qquad\lim_{k\to\infty}\varphi_k(x)=f(x),\quad\text{对所有 }x.$$特别地，对所有 $x$ 和 $k$，有 $|\varphi_k(x)|\le|f(x)|$。

*证明*：使用分解 $f(x)=f^+(x)-f^-(x)$，其中$$f^+(x)=\max(f(x),0),\qquad f^-(x)=\max(-f(x),0).$$

由于 $f^+$、$f^-$ 都非负，前一定理给出两个递增的非负简单函数序列 $\{\varphi_k^{(1)}(x)\}_{k=1}^{\infty}$ 与 $\{\varphi_k^{(2)}(x)\}_{k=1}^{\infty}$，分别逐点收敛于 $f^+$、$f^-$。令$$\varphi_k(x)=\varphi_k^{(1)}(x)-\varphi_k^{(2)}(x),$$则对所有 $x$，都有 $\varphi_k(x)\to f(x)$。最后，由 $f^+$、$f^-$ 的定义及两列逼近函数的性质，$$|\varphi_k(x)|=\varphi_k^{(1)}(x)+\varphi_k^{(2)}(x),$$所以 $\{|\varphi_k|\}$ 递增。$\square$

还可以进一步用阶梯函数逼近。不过，一般只能保证几乎处处收敛。

**定理 4.3**：设 $f$ 在 $\mathbb{R}^d$ 上可测，则存在阶梯函数序列 $\{\psi_k\}_{k=1}^{\infty}$，对几乎所有 $x$ 逐点收敛于 $f(x)$。

*证明*：由前一结果，只需证明：若 $E$ 可测且测度有限，则 $f=\chi_E$ 可以用阶梯函数逼近。回顾定理 3.4(iv)：对每个 $\epsilon>0$，都存在正方体 $Q_1,\ldots,Q_N$，使 $m(E\triangle\bigcup_{j=1}^NQ_j)\le\epsilon$。将这些正方体的各边延伸，考虑形成的网格，就得到几乎不交的矩形 $\widetilde{R}_1,\ldots,\widetilde{R}_M$，使得 $\bigcup_{j=1}^NQ_j=\bigcup_{j=1}^M\widetilde{R}_j$。在每个 $\widetilde{R}_j$ 内取稍小的矩形 $R_j$，得到两两不交的矩形族，并满足 $m(E\triangle\bigcup_{j=1}^MR_j)\le2\epsilon$。因此$$f(x)=\sum_{j=1}^M\chi_{R_j}(x),$$可能的例外点只构成一个测度不超过 $2\epsilon$ 的集合。

所以，对每个 $k\ge1$，存在阶梯函数 $\psi_k(x)$，使得若令$$E_k=\{x:f(x)\ne\psi_k(x)\},$$则 $m(E_k)\le2^{-k}$。再令 $F_K=\bigcup_{j=K+1}^{\infty}E_j$、$F=\bigcap_{K=1}^{\infty}F_K$。由于 $m(F_K)\le2^{-K}$，有 $m(F)=0$；而对 $F$ 的补集中的每个 $x$，都有 $\psi_k(x)\to f(x)$。$\square$

### 4.3 Littlewood 三原则

可测集和可测函数虽然是新的工具，但不应忽略它们与所取代的旧概念之间的关系。Littlewood 恰当地用三个原则概括了这些联系，为初学这一理论提供了有用的直观指引。

1. 每个集合都几乎是有限个区间的并。
2. 每个函数都几乎连续。
3. 每个收敛序列都几乎一致收敛。

这里的集合与函数当然都假定可测。关键在于“几乎”这个词，必须在各自的语境中作适当理解。第一原则的精确形式见定理 3.4(iv)。第三原则的精确表述则是下面的重要结果。

**定理 4.4**（Egorov）：设 $\{f_k\}_{k=1}^{\infty}$ 是定义在可测集 $E$ 上的可测函数序列，$m(E)<\infty$，且 $f_k\to f$ 在 $E$ 上几乎处处成立。给定 $\epsilon>0$，可以找到闭集 $A_\epsilon\subset E$，使得 $m(E-A_\epsilon)\le\epsilon$，且 $f_k\to f$ 在 $A_\epsilon$ 上一致成立。

*证明*：不妨假定对每个 $x\in E$ 都有 $f_k(x)\to f(x)$。对每个正整数 $n$ 和非负整数 $k$，令$$E_k^n=\{x\in E:|f_j(x)-f(x)|<1/n,\quad\text{对所有 }j>k\}.$$译注：原文将 $n$、$k$ 都称为非负整数；由于式中出现 $1/n$，这里应取 $n\ge1$。

固定 $n$，有 $E_k^n\subset E_{k+1}^n$，且当 $k\to\infty$ 时 $E_k^n\nearrow E$。由推论 3.3，存在 $k_n$，使得 $m(E-E_{k_n}^n)<1/2^n$。按照构造，$$|f_j(x)-f(x)|<1/n\qquad\text{当 }j>k_n\text{ 且 }x\in E_{k_n}^n.$$

选取 $N$ 使 $\sum_{n=N}^{\infty}2^{-n}<\epsilon/2$，并令$$\widetilde{A}_\epsilon=\bigcap_{n\ge N}E_{k_n}^n.$$

首先，$$m(E-\widetilde{A}_\epsilon)\le\sum_{n=N}^{\infty}m(E-E_{k_n}^n)<\epsilon/2.$$

其次，给定 $\delta>0$，选取 $n\ge N$ 使 $1/n<\delta$。若 $x\in\widetilde{A}_\epsilon$，则 $x\in E_{k_n}^n$，所以只要 $j>k_n$，就有 $|f_j(x)-f(x)|<\delta$。因此 $f_k$ 在 $\widetilde{A}_\epsilon$ 上一致收敛于 $f$。

最后，应用定理 3.4，选取闭子集 $A_\epsilon\subset\widetilde{A}_\epsilon$，使 $m(\widetilde{A}_\epsilon-A_\epsilon)<\epsilon/2$。于是 $m(E-A_\epsilon)<\epsilon$，定理得证。$\square$

下一个定理证明 Littlewood 第二原则的正确性。

**定理 4.5**（Lusin）：设 $f$ 在有限测度的可测集 $E$ 上可测且处处取有限值。则对每个 $\epsilon>0$，都存在闭集 $F_\epsilon$，满足$$F_\epsilon\subset E,\qquad m(E-F_\epsilon)\le\epsilon,$$并使得 $f|_{F_\epsilon}$ 连续。

$f|_{F_\epsilon}$ 表示将 $f$ 限制在集合 $F_\epsilon$ 上。定理的结论是说，把 $f$ 只看作定义在 $F_\epsilon$ 上的函数时，它是连续的。不过，定理并未断言一个更强的结论：原来定义在 $E$ 上的函数 $f$ 在 $F_\epsilon$ 的各点连续。

*证明*：取阶梯函数序列 $f_n$，使 $f_n\to f$ 几乎处处成立。可以找到集合 $E_n$，使得 $m(E_n)<1/2^n$，且 $f_n$ 在 $E_n$ 外连续。由 Egorov 定理，可以找到集合 $A_{\epsilon/3}$，使 $f_n\to f$ 在其上一致成立，且 $m(E-A_{\epsilon/3})\le\epsilon/3$。选取足够大的 $N$，使 $\sum_{n\ge N}1/2^n<\epsilon/3$，再考虑$$F'=A_{\epsilon/3}-\bigcup_{n\ge N}E_n.$$

对每个 $n\ge N$，$f_n$ 在 $F'$ 上连续，因此作为 $\{f_n\}$ 的一致极限，$f$ 也在 $F'$ 上连续。最后，只需用闭集 $F_\epsilon\subset F'$ 逼近 $F'$，使 $m(F'-F_\epsilon)<\epsilon/3$，即可完成证明。$\square$
