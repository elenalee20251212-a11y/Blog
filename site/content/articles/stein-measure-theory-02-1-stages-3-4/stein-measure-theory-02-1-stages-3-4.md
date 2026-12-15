---
title: Real Analysis 第二章 1 Lebesgue 积分：基本性质与收敛定理（阶段三、四）
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 6
---

# 2 积分理论

## 1 Lebesgue 积分：基本性质与收敛定理（续）

### 阶段三：非负函数

现在考虑可测且非负、但不一定有界的函数。允许这些函数取扩展值至关重要，也就是说，它们可以在一个可测集上取值 $+\infty$。与此相关，约定：若正数集合无界，则其上确界定义为 $+\infty$。

对这样的函数 $f$，定义其（扩展）Lebesgue 积分为$$\int f(x)\,dx=\sup_g\int g(x)\,dx,$$其中上确界取遍所有满足 $0\le g\le f$ 的可测函数 $g$，并要求 $g$ 有界且支集包含在一个有限测度集合中。

按上述定义，积分的上确界只有两种可能：有限或无穷。若第一种情形成立，即 $\int f(x)\,dx<\infty$，就称 $f$ 是 Lebesgue 可积的，或简称可积。

显然，若 $E\subset\mathbb{R}^d$ 是任意可测集且 $f\ge0$，则 $f\chi_E$ 仍非负。定义$$\int_E f(x)\,dx=\int f(x)\chi_E(x)\,dx.$$ $\mathbb{R}^d$ 上可积与不可积函数的简单例子如下：$$f_a(x)= \begin{cases} |x|^{-a},&|x|\le1,\\ 0,&|x|>1, \end{cases}$$ $$F_a(x)=\frac{1}{1+|x|^a},\qquad x\in\mathbb{R}^d.$$当且仅当 $a<d$ 时 $f_a$ 可积；当且仅当 $a>d$ 时 $F_a$ 可积。参见推论 1.10 后的讨论以及练习 10。

**命题 1.6**：非负可测函数的积分具有以下性质：

- (i) **线性性**。若 $f,g\ge0$ 且 $a,b$ 是正实数，则$$\int(af+bg)=a\int f+b\int g.$$
- (ii) **可加性**。若 $E,F$ 不交且 $f\ge0$，则$$\int_{E\cup F}f=\int_Ef+\int_Ff.$$
- (iii) **单调性**。若 $0\le f\le g$，则$$\int f\le\int g.$$
- (iv) 若 $g$ 可积且 $0\le f\le g$，则 $f$ 可积。
- (v) 若 $f$ 可积，则 $f(x)<\infty$ 几乎处处。
- (vi) 若 $\int f=0$，则 $f(x)=0$ 几乎处处。

*证明*：前四条中，只有 (i) 不能直接从定义推出。先取 $a=b=1$。若 $\varphi\le f$、$\psi\le g$，且二者有界、支集均包含在有限测度集合中，则 $\varphi+\psi\le f+g$，而 $\varphi+\psi$ 也有界，且支集包含在有限测度集合中。因此$$\int f+\int g\le\int(f+g).$$为证明反向不等式，设 $\eta$ 有界，支集包含在有限测度集合中，且 $\eta\le f+g$。定义 $\eta_1(x)=\min(f(x),\eta(x))$、$\eta_2=\eta-\eta_1$，则$$\eta_1\le f\qquad\text{且}\qquad\eta_2\le g.$$此外，$\eta_1,\eta_2$ 都有界，且支集分别包含在有限测度集合中。于是$$\int\eta=\int(\eta_1+\eta_2)=\int\eta_1+\int\eta_2\le\int f+\int g.$$对 $\eta$ 取上确界，即得所需反向不等式。

证明 (v) 时，令 $E_k=\{x:f(x)\ge k\}$，$E_\infty=\{x:f(x)=\infty\}$。则$$\int f\ge\int\chi_{E_k}f\ge k\,m(E_k),$$所以当 $k\to\infty$ 时 $m(E_k)\to0$。又因 $E_k\searrow E_\infty$，由上一章推论 3.3 可知 $m(E_\infty)=0$。证明 (vi) 与定理 1.4 证明后的观察相同。

下面研究非负可测函数的重要收敛定理。为引出后续结果，先问：若 $f_n\ge0$ 且 $f_n(x)\to f(x)$ 几乎处处，是否有 $\int f_n\,dx\to\int f\,dx$？遗憾的是，下面的例子给出否定答案，并说明必须调整问题的表述，才能得到正确的收敛结论。令$$f_n(x)= \begin{cases} n,&0<x<1/n,\\ 0,&\text{其他情形}. \end{cases}$$则对每个 $x$ 都有 $f_n(x)\to0$，但对所有 $n$ 都有 $\int f_n(x)\,dx=1$。在这个例子中，积分的极限大于极限函数的积分。下面将看到，一般情形下也是如此。

**引理 1.7（Fatou）**：设 $\{f_n\}$ 是一列满足 $f_n\ge0$ 的可测函数。若 $f_n(x)\to f(x)$ 几乎处处，则$$\int f\le\liminf_{n\to\infty}\int f_n.$$

*证明*：设 $0\le g\le f$，其中 $g$ 有界且支集包含在有限测度集合 $E$ 中。令 $g_n(x)=\min(g(x),f_n(x))$，则 $g_n$ 可测，支集包含在 $E$ 中，且 $g_n(x)\to g(x)$ 几乎处处。因此由有界收敛定理，$$\int g_n\longrightarrow\int g.$$按构造还有 $g_n\le f_n$，故 $\int g_n\le\int f_n$，从而$$\int g\le\liminf_{n\to\infty}\int f_n.$$对所有这样的 $g$ 取上确界，即得所需不等式。特别地，这里不排除 $\int f=\infty$ 或 $\liminf_{n\to\infty}\int f_n=\infty$ 的情形。$\square$

现在立即可以推出以下一系列推论。

**推论 1.8**：设 $f$ 是非负可测函数，$\{f_n\}$ 是一列非负可测函数，满足 $f_n(x)\le f(x)$ 且 $f_n(x)\to f(x)$ 几乎处处。则$$\lim_{n\to\infty}\int f_n=\int f.$$

*证明*：由于 $f_n(x)\le f(x)$ 几乎处处，必有 $\int f_n\le\int f$，所以$$\limsup_{n\to\infty}\int f_n\le\int f.$$此不等式与 Fatou 引理合起来便给出所需极限。$\square$

由此可得到非负可测函数的基本收敛定理。为表述它，先引入记号。

与表示集合递增、递减的符号 $\nearrow$ 和 $\searrow$ 类似，我们记$$f_n\nearrow f.$$这表示 $\{f_n\}_{n=1}^{\infty}$ 是一列可测函数，并满足$$f_n(x)\le f_{n+1}(x)\quad\text{几乎处处，对所有 }n\ge1, \qquad\text{且}\qquad \lim_{n\to\infty}f_n(x)=f(x)\quad\text{几乎处处}.$$类似地，当$$f_n(x)\ge f_{n+1}(x)\quad\text{几乎处处，对所有 }n\ge1, \qquad\text{且}\qquad \lim_{n\to\infty}f_n(x)=f(x)\quad\text{几乎处处},$$时，记作 $f_n\searrow f$。

**推论 1.9（单调收敛定理）**：设 $\{f_n\}$ 是一列满足 $f_n\ge0$ 的可测函数，且 $f_n\nearrow f$。则$$\lim_{n\to\infty}\int f_n=\int f.$$

单调收敛定理有以下有用推论。

**推论 1.10**：设 $\sum_{k=1}^{\infty}a_k(x)$ 是一项项满足 $a_k(x)\ge0$ 的函数级数，且每个 $a_k$ 都可测，则$$\int\sum_{k=1}^{\infty}a_k(x)\,dx=\sum_{k=1}^{\infty}\int a_k(x)\,dx.$$若 $\sum_{k=1}^{\infty}\int a_k(x)\,dx$ 有限，则级数 $\sum_{k=1}^{\infty}a_k(x)$ 几乎处处收敛。

*证明*：令 $f_n(x)=\sum_{k=1}^{n}a_k(x)$，$f(x)=\sum_{k=1}^{\infty}a_k(x)$。函数 $f_n$ 可测，满足 $f_n(x)\le f_{n+1}(x)$，且当 $n\to\infty$ 时 $f_n(x)\to f(x)$。由于$$\int f_n=\sum_{k=1}^{n}\int a_k(x)\,dx,$$单调收敛定理给出$$\sum_{k=1}^{\infty}\int a_k(x)\,dx=\int\sum_{k=1}^{\infty}a_k(x)\,dx.$$若 $\sum_k\int a_k<\infty$，则上式说明 $\sum_{k=1}^{\infty}a_k(x)$ 可积。由前面的观察，它几乎处处有限，故该级数几乎处处收敛。$\square$

给出此推论的两个漂亮应用。第一个应用是另一种证明 Borel–Cantelli 引理（见第一章练习 16）：若 $E_1,E_2,\ldots$ 是一列可测集且 $\sum m(E_k)<\infty$，则属于无穷多个 $E_k$ 的点集测度为零。为证明此结论，令$$a_k(x)=\chi_{E_k}(x).$$点 $x$ 属于无穷多个 $E_k$，当且仅当 $\sum_{k=1}^{\infty}a_k(x)=\infty$。关于 $\sum m(E_k)$ 的假设恰好表示 $\sum_{k=1}^{\infty}\int a_k(x)\,dx<\infty$。由推论 1.10，$\sum_{k=1}^{\infty}a_k(x)$ 除了一个零测集外处处有限，因此 Borel–Cantelli 引理得证。

第二个应用将在第三章讨论恒等逼近时用到。考虑函数$$f(x)= \begin{cases} \dfrac{1}{|x|^{d+1}},&x\ne0,\\ 0,&\text{其他情形}. \end{cases}$$下面证明 $f$ 在任意球外，即在 $|x|\ge\epsilon$ 处可积，并且$$\int_{|x|\ge\epsilon}f(x)\,dx\le\frac{C}{\epsilon} \qquad\text{其中 }C>0\text{ 为某个常数}.$$

事实上，令 $A_k=\{x\in\mathbb{R}^d:2^k\epsilon<|x|\le2^{k+1}\epsilon\}$，并定义$$g(x)=\sum_{k=0}^{\infty}a_k(x),\qquad a_k(x)=\frac{1}{(2^k\epsilon)^{d+1}}\chi_{A_k}(x).$$显然 $f(x)\le g(x)$，故 $\int f\le\int g$。集合 $A_k$ 是集合 $\mathcal A=\{1<|x|<2\}$ 按比例 $2^k\epsilon$ 伸缩所得。由 Lebesgue 测度在伸缩变换下的变换公式，$m(A_k)=(2^k\epsilon)^d m(\mathcal A)$。再由推论 1.10，$$\int g=\sum_{k=0}^{\infty}\frac{m(A_k)}{(2^k\epsilon)^{d+1}} =m(\mathcal A)\sum_{k=0}^{\infty}\frac{(2^k\epsilon)^d}{(2^k\epsilon)^{d+1}} =\frac{C}{\epsilon},$$其中 $C=2m(\mathcal A)$。注意，同一伸缩变换公式事实上还给出$$\int_{|x|\ge\epsilon}\frac{dx}{|x|^{d+1}} =\frac1\epsilon\int_{|x|\ge1}\frac{dx}{|x|^{d+1}}.$$另见下文恒等式 (7)。

### 阶段四：一般情形

若 $f$ 是 $\mathbb{R}^d$ 上任意实值可测函数，则称 $f$ 是 Lebesgue 可积的（或简称可积），如果非负可测函数 $|f|$ 按上一节的定义可积。若 $f$ Lebesgue 可积，下面为它的积分赋予意义。先定义$$f^+(x)=\max(f(x),0),\qquad f^-(x)=\max(-f(x),0),$$于是 $f^+,f^-\ge0$ 且 $f^+-f^-=f$。由于 $f^\pm\le|f|$，只要 $f$ 可积，$f^+$ 和 $f^-$ 就都可积。此时定义 $f$ 的 Lebesgue 积分为$$\int f=\int f^+-\int f^-.$$

实际应用中常会遇到 $f=f_1-f_2$ 的多种分解，其中 $f_1,f_2$ 都是非负可积函数。我们希望无论采用哪一种分解，都有$$\int f=\int f_1-\int f_2.$$也就是说，积分的定义应当与 $f=f_1-f_2$ 的分解无关。为说明这一点，设另一种分解为 $f=g_1-g_2$，其中 $g_1,g_2$ 也都是非负可积函数。由 $f_1-f_2=g_1-g_2$，可知 $f_1+g_2=g_1+f_2$。等式两边都是非负可测函数，因此应用这类函数积分的线性性，得到$$\int f_1+\int g_2=\int g_1+\int f_2.$$其中所有积分都有限，故所需结论成立：$$\int f_1-\int f_2=\int g_1-\int g_2.$$

对于上述定义，有两点值得记住。改变 $f$ 在零测集上的取值，不会改变它的可积性或积分值。因此，在积分理论中采用如下约定很有用：允许函数在零测集上未定义。此外，由命题 1.6 的 (v)，可积函数几乎处处取有限值。因此利用上述约定，我们总可以将两个可积函数 $f,g$ 相加，因为它们可能取扩展值而导致 $f+g$ 不明确的地方只落在一个零测集上。进一步说，谈论一个函数 $f$，实际上也就是谈论所有几乎处处等于 $f$ 的函数所组成的等价类。

直接应用定义以及前面证明的性质，即得积分的所有基本性质：

**命题 1.11**：Lebesgue 可积函数的积分具有线性性、可加性、单调性，并满足三角不等式。

下面收集两个本身也有启发意义、并且还将用于证明下一定理的结果。

**命题 1.12**：设 $f$ 在 $\mathbb{R}^d$ 上可积。则对每个 $\epsilon>0$：

- (i) 存在有限测度集合 $B$（例如一个球），使得$$\int_{B^c}|f|<\epsilon.$$
- (ii) 存在 $\delta>0$，使得$$\int_E|f|<\epsilon\qquad\text{只要 }m(E)<\delta.$$

后一条称为**绝对连续性**。

*证明*：将 $f$ 换成 $|f|$，可不失一般性地假设 $f\ge0$。

证明第一条时，令 $B_N$ 是以原点为中心、半径为 $N$ 的球，并令 $f_N(x)=f(x)\chi_{B_N}(x)$。则 $f_N\ge0$ 可测，$f_N(x)\le f_{N+1}(x)$，且当 $N\to\infty$ 时 $f_N(x)\to f(x)$。由单调收敛定理，$$\lim_{N\to\infty}\int f_N=\int f.$$特别地，对某个充分大的 $N$，有$$0\le\int f-\int f\chi_{B_N}<\epsilon.$$又因 $1-\chi_{B_N}=\chi_{B_N^c}$，故 $\int_{B_N^c}f<\epsilon$，这正是所需结论。

证明第二条时仍可假设 $f\ge0$。令 $f_N(x)=f(x)\chi_{E_N}(x)$，其中$$E_N=\{x:f(x)\le N\}.$$同样，$f_N\ge0$ 可测，$f_N(x)\le f_{N+1}(x)$。由单调收敛定理，对给定的 $\epsilon>0$，可选整数 $N>0$，使得$$\int(f-f_N)<\frac{\epsilon}{2}.$$现在取 $\delta>0$ 使 $N\delta<\epsilon/2$。若 $m(E)<\delta$，则

$$

\begin{aligned}
\int_E f
&=\int_E(f-f_N)+\int_Ef_N\\
&\le\int(f-f_N)+\int_Ef_N\\
&\le\int(f-f_N)+Nm(E)\\
&\le\frac{\epsilon}{2}+\frac{\epsilon}{2}=\epsilon.
\end{aligned}
$$

命题得证。$\square$

直观上，可积函数的积分有限，所以应当以某种意义在无穷远处消失；命题的第一条对此给出了精确表述。不过要注意，可积性并不保证函数在 $|x|$ 变大时按更朴素的逐点意义趋于零。见练习 6。

现在可以证明 Lebesgue 积分理论的基石——控制收敛定理。它可看作前面工作的总结，是关于极限与积分相互作用的一般结论。

**定理 1.13**：设 $\{f_n\}$ 是一列可测函数，且当 $n\to\infty$ 时 $f_n(x)\to f(x)$ 几乎处处。若 $|f_n(x)|\le g(x)$，其中 $g$ 可积，则$$\int|f_n-f|\longrightarrow0\qquad\text{当 }n\to\infty,$$因此$$\int f_n\longrightarrow\int f\qquad\text{当 }n\to\infty.$$

*证明*：对每个 $N\ge0$，令 $E_N=\{x:|x|\le N,\ g(x)\le N\}$。给定 $\epsilon>0$，如同上一命题第一条的证明，可取 $N$ 使 $\int_{E_N^c}g<\epsilon$。于是 $f_n\chi_{E_N}$ 有界（以 $N$ 为界），且支集包含在有限测度集合中；由有界收敛定理，$$\int_{E_N}|f_n-f|<\epsilon\qquad\text{对所有充分大的 }n.$$因此对所有充分大的 $n$，

$$

\begin{aligned}
\int|f_n-f|
&=\int_{E_N}|f_n-f|+\int_{E_N^c}|f_n-f|\\
&\le\int_{E_N}|f_n-f|+2\int_{E_N^c}g\\
&\le\epsilon+2\epsilon=3\epsilon.
\end{aligned}
$$

定理得证。$\square$

### 复值函数

若 $f$ 是 $\mathbb{R}^d$ 上的复值函数，可将它写作$$f(x)=u(x)+iv(x),$$其中 $u,v$ 分别称为 $f$ 的实部和虚部，且都取实值。$f$ 可测当且仅当 $u$ 和 $v$ 都可测。若非负函数 $|f(x)|=(u(x)^2+v(x)^2)^{1/2}$ 按前述定义 Lebesgue 可积，则称 $f$ Lebesgue 可积。

显然$$|u(x)|\le|f(x)|\qquad\text{且}\qquad|v(x)|\le|f(x)|.$$此外，若 $a,b\ge0$，则 $(a+b)^{1/2}\le a^{1/2}+b^{1/2}$，所以$$|f(x)|\le|u(x)|+|v(x)|.$$由这些简单不等式可知，复值函数可积当且仅当它的实部和虚部都可积。此时定义 $f$ 的 Lebesgue 积分为$$\int f(x)\,dx=\int u(x)\,dx+i\int v(x)\,dx.$$最后，若 $E\subset\mathbb{R}^d$ 可测，且 $f$ 是定义在 $E$ 上的复值可测函数，则称 $f$ 在 $E$ 上 Lebesgue 可积，如果 $f\chi_E$ 在 $\mathbb{R}^d$ 上可积，并定义 $\int_E f=\int f\chi_E$。

可测子集 $E\subset\mathbb{R}^d$ 上所有复值可积函数组成一个以 $\mathbb{C}$ 为标量域的向量空间。事实上，若 $f,g$ 可积，则由三角不等式有 $|(f+g)(x)|\le|f(x)|+|g(x)|$，再由积分的单调性，$$\int_E|f+g|\le\int_E|f|+\int_E|g|<\infty,$$所以 $f+g$ 可积。显然，若 $a\in\mathbb{C}$ 且 $f$ 可积，则 $af$ 也可积。最后，积分仍然满足关于复数标量的线性性。
