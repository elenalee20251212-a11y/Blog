---
title: Real Analysis 第二章 1 Lebesgue 积分：基本性质与收敛定理（阶段一、二）
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 5
---

# 2 积分理论

*“在先后提出的诸多实变量积分定义中，我只保留了我认为理解积分问题所经历的变化，以及把看似简单的面积概念与积分的某些更复杂的解析定义联系起来所不可缺少的定义。人们可能会问，花功夫研究这些复杂性是否足够有意义，是否不如只研究简单定义即可处理的函数。……正如本课程将要看到的，这样做就不得不放弃解决许多早已提出、表述却很简单的问题。引入比黎曼定义更一般的积分定义，是为了求解这些问题，而不是为了追求复杂性。”* ——H. Lebesgue，1903

## 1 Lebesgue 积分：基本性质与收敛定理

$\mathbb{R}^d$ 上 Lebesgue 积分的一般概念将分阶段逐步建立，每一步都纳入范围更大的函数族。在每个阶段，我们都会看到积分满足线性、单调性等基本性质，并证明相应的收敛定理；这些定理体现了积分与极限交换的条件。完成这一过程后，我们就建立起一套一般积分理论，它将成为研究后续问题的重要工具。

我们分四个阶段逐步定义积分：

1. 简单函数；
2. 支集包含在有限测度集合中的有界函数；
3. 非负函数；
4. 可积函数（一般情形）。

首先强调，所有函数都假设可测。起初我们也只考虑取实值的有限值函数。之后还会考虑扩展实值函数和复值函数。

### 阶段一：简单函数

回忆上一章，简单函数 $\varphi$ 是有限和$$\varphi(x)=\sum_{k=1}^{N}a_k\chi_{E_k}(x),\quad (1)$$其中 $E_k$ 是有限测度的可测集，$a_k$ 是常数。这个定义带来一个问题：一个简单函数可以有许多种这样的有限线性组合表示。例如，对任何有限测度可测集 $E$，都有 $0=\chi_E-\chi_E$。幸运的是，简单函数有一种表示无歧义，并且在应用中自然且有用。

$\varphi$ 的**标准形式**是式 (1) 的唯一分解，其中各数 $a_k$ 互不相同且均非零，各集合 $E_k$ 两两不交。求标准形式很直接：由于 $\varphi$ 只取有限多个互异的非零值，设为 $c_1,\ldots,c_M$，令 $F_k=\{x:\varphi(x)=c_k\}$。这些集合两两不交，故 $\varphi=\sum_{k=1}^{M}c_k\chi_{F_k}$ 就是所需的标准形式。

若简单函数 $\varphi$ 的标准形式为 $\varphi(x)=\sum_{k=1}^{M}c_k\chi_{F_k}(x)$，则定义 $\varphi$ 的 Lebesgue 积分为$$\int_{\mathbb{R}^d}\varphi(x)\,dx=\sum_{k=1}^{M}c_km(F_k).$$若 $E\subset\mathbb{R}^d$ 是有限测度可测集，则 $\varphi(x)\chi_E(x)$ 也是简单函数，并定义$$\int_E\varphi(x)\,dx=\int \varphi(x)\chi_E(x)\,dx.$$为强调积分定义中采用了 Lebesgue 测度 $m$，有时也将简单函数 $\varphi$ 的 Lebesgue 积分记作$$\int_{\mathbb{R}^d}\varphi(x)\,dm(x).$$实际上，为了方便，我们常把 $\mathbb{R}^d$ 上的积分写作 $\int\varphi(x)\,dx$，或简写成 $\int\varphi$。

**命题 1.1**：上述简单函数积分具有以下性质：

- (i) **表示无关性**。若 $\varphi=\sum_{k=1}^{N}a_k\chi_{E_k}$ 是 $\varphi$ 的任意一种表示，则$$\int\varphi=\sum_{k=1}^{N}a_km(E_k).$$
- (ii) **线性性**。若 $\varphi,\psi$ 是简单函数且 $a,b\in\mathbb{R}$，则$$\int(a\varphi+b\psi)=a\int\varphi+b\int\psi.$$
- (iii) **可加性**。若 $E,F\subset\mathbb{R}^d$ 不交且测度有限，则$$\int_{E\cup F}\varphi=\int_E\varphi+\int_F\varphi.$$
- (iv) **单调性**。若简单函数 $\varphi\le\psi$，则$$\int\varphi\le\int\psi.$$
- (v) **三角不等式**。若 $\varphi$ 是简单函数，则 $|\varphi|$ 也是简单函数，且$$\left|\int\varphi\right|\le\int|\varphi|.$$

*证明*：稍需说明的只有第一条，它断言：简单函数无论写成特征函数的哪一种线性组合，积分都可以用该表示来计算。

先设 $\varphi=\sum_{k=1}^{N}a_k\chi_{E_k}$，其中 $E_k$ 两两不交，但不要求 $a_k$ 互异或非零。对 $\{a_k\}$ 中每个互异的非零值 $a$，令 $E'_a=\bigcup E_k$，这里并集取遍所有满足 $a_k=a$ 的下标 $k$。于是集合 $E'_a$ 两两不交，且 $m(E'_a)=\sum m(E_k)$，两处求和都遍历上述同一组下标。显然 $\varphi=\sum a\chi_{E'_a}$，其中求和遍历 $\{a_k\}$ 的互异非零值。因而$$\int\varphi=\sum a\,m(E'_a)=\sum_{k=1}^{N}a_km(E_k).$$

再设 $\varphi=\sum_{k=1}^{N}a_k\chi_{E_k}$，现在不再假设 $E_k$ 两两不交。我们可以将分解所涉及的并集 $\bigcup_{k=1}^{N}E_k$“细分”，找到集合 $E_1^*,E_2^*,\ldots,E_n^*$，使得 $\bigcup_{k=1}^{N}E_k=\bigcup_{j=1}^{n}E_j^*$，各 $E_j^*$ 两两不交，而且对每个 $k$ 都有 $E_k=\bigcup E_j^*$，其中并集遍历包含在 $E_k$ 中的那些 $E_j^*$。（这一初等事实的证明见练习 1。）对每个 $j$，令 $a_j^*=\sum a_k$，求和遍历所有满足 $E_j^*\subset E_k$ 的 $k$。显然 $\varphi=\sum_{j=1}^{n}a_j^*\chi_{E_j^*}$。由于 $E_j^*$ 两两不交，这就是上面已处理的情形。因此$$\int\varphi=\sum_j a_j^*m(E_j^*)=\sum_j\sum_{E_k\supset E_j^*}a_km(E_j^*)=\sum_k a_km(E_k),$$第一条得证。

第二条可由 $\varphi,\psi$ 的任意表示以及第一条的显然线性性推出。关于集合的可加性，要注意若 $E,F$ 不交，则$$\chi_{E\cup F}=\chi_E+\chi_F;$$应用积分的线性性即可得到 $\int_{E\cup F}\varphi=\int_E\varphi+\int_F\varphi$。若简单函数 $\eta\ge0$，则其标准形式处处非负，所以按积分定义有 $\int\eta\ge0$。对 $\eta=\psi-\varphi$ 应用这一结论，便得单调性。最后证明三角不等式。将 $\varphi$ 写成标准形式 $\varphi=\sum_{k=1}^{N}a_k\chi_{E_k}$，可见$$|\varphi|=\sum_{k=1}^{N}|a_k|\chi_{E_k}(x).$$因此由积分定义中的三角不等式，$$\left|\int\varphi\right|=\left|\sum_{k=1}^{N}a_km(E_k)\right|\le\sum_{k=1}^{N}|a_k|m(E_k)=\int|\varphi|.$$ $\square$

顺便指出一个简单事实：若简单函数 $f,g$ 几乎处处相等，则 $\int f=\int g$。下面各阶段对积分的扩展仍将保留这个结论。

### 阶段二：支集包含在有限测度集合中的有界函数

可测函数 $f$ 的**支集**定义为所有 $f$ 不为零的点组成的集合：$$\operatorname{supp}(f)=\{x:f(x)\ne0\}.$$若 $f(x)=0$ 对所有 $x\notin E$ 成立，也称 $f$ 支集包含在集合 $E$ 中。

由于 $f$ 可测，集合 $\operatorname{supp}(f)$ 也可测。下面考虑那些有界且满足 $m(\operatorname{supp}(f))<\infty$ 的可测函数。上一章定理 4.2 给出一个重要结果：若函数 $f$ 以 $M$ 为界且支集包含在集合 $E$ 中，则存在一列简单函数 $\{\varphi_n\}$，每个 $\varphi_n$ 均以 $M$ 为界、支集包含在 $E$ 中，并且$$\varphi_n(x)\to f(x)\qquad\text{对所有 }x.$$

下面的关键引理使我们能够为支集包含在有限测度集合中的有界函数定义积分。

**引理 1.2**：设有界函数 $f$ 的支集包含在有限测度集合 $E$ 中。若 $\{\varphi_n\}_{n=1}^{\infty}$ 是任意一列简单函数，每个函数均以 $M$ 为界、支集包含在 $E$ 中，且 $\varphi_n(x)\to f(x)$ 几乎处处成立，则：

- (i) 极限 $\lim_{n\to\infty}\int\varphi_n$ 存在；
- (ii) 若 $f=0$ 几乎处处，则 $\lim_{n\to\infty}\int\varphi_n=0$。

*证明*：如果 $\varphi_n$ 在 $E$ 上一致收敛于 $f$，那么引理中的结论几乎显然。这里改为回忆 Littlewood 的一个原理：可测函数列的收敛“几乎”一致。该原理的精确表述是 Egorov 定理，我们已在第一章证明过，现在将应用于此。

由于 $E$ 测度有限，给定 $\epsilon>0$，Egorov 定理保证存在 $E$ 的闭可测子集 $A_\epsilon$，使得 $m(E-A_\epsilon)\le\epsilon$，且 $\varphi_n\to f$ 在 $A_\epsilon$ 上一致收敛。令 $I_n=\int\varphi_n$，则

$$

\begin{aligned}
|I_n-I_m|&\le\int_E|\varphi_n(x)-\varphi_m(x)|\,dx\\
&=\int_{A_\epsilon}|\varphi_n(x)-\varphi_m(x)|\,dx+\int_{E-A_\epsilon}|\varphi_n(x)-\varphi_m(x)|\,dx\\
&\le\int_{A_\epsilon}|\varphi_n(x)-\varphi_m(x)|\,dx+2M\,m(E-A_\epsilon)\\
&\le\int_{A_\epsilon}|\varphi_n(x)-\varphi_m(x)|\,dx+2M\epsilon.
\end{aligned}
$$

由一致收敛，对所有 $x\in A_\epsilon$，当 $n,m$ 充分大时有 $|\varphi_n(x)-\varphi_m(x)|<\epsilon$。于是$$|I_n-I_m|\le m(E)\epsilon+2M\epsilon \qquad\text{对所有充分大的 }n,m.$$由于 $\epsilon$ 任意且 $m(E)<\infty$，这证明 $\{I_n\}$ 是 Cauchy 列，因而收敛。对于第二条，若 $f=0$ 几乎处处，重复上述论证可得 $|I_n|\le m(E)\epsilon+M\epsilon$，从而 $\lim_{n\to\infty}I_n=0$，得证。

利用引理 1.2，现在可以对支集包含在有限测度集合中的有界函数进行积分。对这样的函数 $f$，定义其 Lebesgue 积分为$$\int f(x)\,dx=\lim_{n\to\infty}\int\varphi_n(x)\,dx,$$其中 $\{\varphi_n\}$ 是任意一列简单函数，满足 $|\varphi_n|\le M$、每个 $\varphi_n$ 的支集包含在 $f$ 的支集中，并且当 $n\to\infty$ 时 $\varphi_n(x)\to f(x)$ 几乎处处。由前一引理可知此极限存在。

接下来首先要证明 $\int f$ 与所用的逼近列 $\{\varphi_n\}$ 无关，这样积分才是良定义的。设 $\{\psi_n\}$ 是另一列简单函数，每个函数均以 $M$ 为界、支集包含在 $\operatorname{supp}(f)$ 中，且当 $n\to\infty$ 时 $\psi_n(x)\to f(x)$ 几乎处处。令 $\eta_n=\varphi_n-\psi_n$，则 $\{\eta_n\}$ 是一列以 $2M$ 为界的简单函数，其支集包含在一个有限测度集合中，并且当 $n\to\infty$ 时 $\eta_n\to0$ 几乎处处。因此由引理 1.2 的第二条，$\int\eta_n\to0$。由该引理，下面两个极限均存在，且彼此相等：$$\lim_{n\to\infty}\int\varphi_n(x)\,dx \qquad\text{与}\qquad \lim_{n\to\infty}\int\psi_n(x)\,dx.$$

若 $E\subset\mathbb{R}^d$ 且 $m(E)<\infty$，而 $f$ 有界并满足 $m(\operatorname{supp}(f))<\infty$，则自然地定义$$\int_E f(x)\,dx=\int f(x)\chi_E(x)\,dx.$$显然，当 $f$ 本身是简单函数时，上述定义的 $\int f$ 与前面研究的简单函数积分一致。这种积分定义的扩展也满足简单函数积分的所有基本性质。

**命题 1.3**：设 $f,g$ 是支集分别包含在有限测度集合中的有界函数，则有以下性质：

- (i) **线性性**。若 $a,b\in\mathbb{R}$，则$$\int(af+bg)=a\int f+b\int g.$$
- (ii) **可加性**。若 $E,F\subset\mathbb{R}^d$ 不交，则$$\int_{E\cup F}f=\int_Ef+\int_Ff.$$
- (iii) **单调性**。若 $f\le g$，则$$\int f\le\int g.$$
- (iv) **三角不等式**。$|f|$ 也是有界函数，且其支集包含在有限测度集合中，并且$$\left|\int f\right|\le\int|f|.$$

以上性质均可由简单函数逼近以及命题 1.1 中简单函数积分的性质推出。

现在可以证明第一个重要的收敛定理。

**定理 1.4（有界收敛定理）**：设 $\{f_n\}$ 是一列可测函数，它们都以 $M$ 为界，支集均包含在有限测度集合 $E$ 中，并且当 $n\to\infty$ 时 $f_n(x)\to f(x)$ 几乎处处成立。则 $f$ 可测、有界，且在 $E$ 外几乎处处为零；并且$$\int|f_n-f|\longrightarrow0\qquad\text{当 }n\to\infty.$$因此$$\int f_n\longrightarrow\int f\quad\text{当 }n\to\infty.$$

*证明*：由假设立即可知，$f$ 几乎处处以 $M$ 为界，且除去一个可能的零测集外，在 $E$ 外为零。显然，由积分的三角不等式，只需证明当 $n\to\infty$ 时 $\int|f_n-f|\to0$。证明重复引理 1.2 中的论证。给定 $\epsilon>0$，由 Egorov 定理可在 $E$ 中找到可测子集 $A_\epsilon$，使得 $m(E-A_\epsilon)\le\epsilon$，且 $f_n\to f$ 在 $A_\epsilon$ 上一致收敛。于是对所有充分大的 $n$ 以及所有 $x\in A_\epsilon$，有 $|f_n(x)-f(x)|\le\epsilon$。综合这些事实，对所有充分大的 $n$，

$$

\begin{aligned}
\int|f_n(x)-f(x)|\,dx
&\le\int_{A_\epsilon}|f_n(x)-f(x)|\,dx+\int_{E-A_\epsilon}|f_n(x)-f(x)|\,dx\\
&\le\epsilon m(E)+2M\,m(E-A_\epsilon).
\end{aligned}
$$

由于 $\epsilon$ 任意，定理得证。

注意，上述收敛定理讨论的是积分与极限的交换，因为其结论正是$$\lim_{n\to\infty}\int f_n=\int\lim_{n\to\infty}f_n.$$

此处还能作一个有用的观察：若 $f\ge0$ 有界、支集包含在有限测度集合 $E$ 中，且 $\int f=0$，则 $f=0$ 几乎处处。事实上，对每个整数 $k\ge1$，令 $E_k=\{x\in E:f(x)\ge1/k\}$。由 $k^{-1}\chi_{E_k}(x)\le f(x)$ 以及积分的单调性，$$k^{-1}m(E_k)\le\int f.$$因此所有 $E_k$ 都是零测集。由于 $\{x:f(x)>0\}=\bigcup_{k=1}^{\infty}E_k$，可知 $f=0$ 几乎处处。

### 回到黎曼可积函数

现在证明黎曼可积函数也是 Lebesgue 可积的。结合刚才证明的有界收敛定理，我们看到 Lebesgue 积分解决了导言中提出的第二个问题。

**定理 1.5**：设 $f$ 在闭区间 $[a,b]$ 上黎曼可积，则 $f$ 可测，且$$\int_{[a,b]}^{\mathcal R} f(x)\,dx=\int_{[a,b]}^{\mathcal L}f(x)\,dx,$$左侧是通常的黎曼积分，右侧是 Lebesgue 积分。

*证明*：按定义，黎曼可积函数有界，设 $|f(x)|\le M$。因此我们需要证明 $f$ 可测，并证明两种积分相等。再由黎曼可积的定义<sup>1</sup>，可构造两列阶梯函数 $\{\varphi_k\}$ 和 $\{\psi_k\}$，满足下列条件：对所有 $x\in[a,b]$ 及 $k\ge1$，都有 $|\varphi_k(x)|\le M$、$|\psi_k(x)|\le M$，$$\varphi_1(x)\le\varphi_2(x)\le\cdots\le f\le\cdots\le\psi_2(x)\le\psi_1(x),$$并且$$\lim_{k\to\infty}\int_{[a,b]}^{\mathcal R}\varphi_k(x)\,dx =\lim_{k\to\infty}\int_{[a,b]}^{\mathcal R}\psi_k(x)\,dx =\int_{[a,b]}^{\mathcal R}f(x)\,dx.\quad (2)$$

下面有几点需要说明。首先，由阶梯函数的定义，阶梯函数的黎曼积分与 Lebesgue 积分相同，因此对所有 $k\ge1$，$$\int_{[a,b]}^{\mathcal R}\varphi_k(x)\,dx=\int_{[a,b]}^{\mathcal L}\varphi_k(x)\,dx, \qquad \int_{[a,b]}^{\mathcal R}\psi_k(x)\,dx=\int_{[a,b]}^{\mathcal L}\psi_k(x)\,dx.\quad (3)$$

其次，令$$\widetilde\varphi(x)=\lim_{k\to\infty}\varphi_k(x),\qquad \widetilde\psi(x)=\lim_{k\to\infty}\psi_k(x).$$有 $\widetilde\varphi\le f\le\widetilde\psi$。此外，$\widetilde\varphi$ 和 $\widetilde\psi$ 都可测，因为它们是阶梯函数的极限；有界收敛定理给出$$\lim_{k\to\infty}\int_{[a,b]}^{\mathcal L}\varphi_k(x)\,dx=\int_{[a,b]}^{\mathcal L}\widetilde\varphi(x)\,dx.$$并且$$\lim_{k\to\infty}\int_{[a,b]}^{\mathcal L}\psi_k(x)\,dx=\int_{[a,b]}^{\mathcal L}\widetilde\psi(x)\,dx.$$

结合式 (2) 和式 (3)，得到$$\int_{[a,b]}^{\mathcal L}(\widetilde\psi(x)-\widetilde\varphi(x))\,dx=0.$$又因 $\psi_k-\varphi_k\ge0$，必有 $\widetilde\psi-\widetilde\varphi\ge0$。由有界收敛定理证明之后的观察，$\widetilde\psi-\widetilde\varphi=0$ 几乎处处。因此 $\widetilde\varphi=\widetilde\psi=f$ 几乎处处，这证明了 $f$ 可测。最后，由 $\varphi_k\to f$ 几乎处处以及积分定义，$$\lim_{k\to\infty}\int_{[a,b]}^{\mathcal L}\varphi_k(x)\,dx=\int_{[a,b]}^{\mathcal L}f(x)\,dx.$$再由式 (2) 和式 (3)，可得 $\int_{[a,b]}^{\mathcal R}f(x)\,dx=\int_{[a,b]}^{\mathcal L}f(x)\,dx$，即所求。

<sup>1</sup> 另见第一册附录第 1 节。
