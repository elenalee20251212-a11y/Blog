---
title: Real Analysis 第二章 2 可积函数空间 L1
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 7
---

# 2 积分理论

## 2 可积函数空间 $L^1$

可积函数构成一个向量空间，这是关于其代数性质的重要观察。一个基本的解析事实是，该向量空间在适当的范数下完备。

对 $\mathbb{R}^d$ 上任意可积函数 $f$，定义其范数<sup>2</sup>$$\|f\|=\|f\|_{L^1}=\|f\|_{L^1(\mathbb{R}^d)}=\int_{\mathbb{R}^d}|f(x)|\,dx.$$全体可积函数连同上述范数，给出了 $L^1(\mathbb{R}^d)$ 的一种（略不精确的）定义。还要注意，$\|f\|=0$ 当且仅当 $f=0$ 几乎处处（见命题 1.6）；这个简单的范数性质反映了我们已经采用的做法：不区分几乎处处相等的两个函数。基于这一点，我们将 $L^1(\mathbb{R}^d)$ 精确定义为可积函数的等价类空间，其中两个函数等价是指它们几乎处处相等。不过，通常仍会方便地沿用略不精确的说法，将 $L^1(\mathbb{R}^d)$ 的元素 $f$ 称为可积函数，尽管它实际上只是这类函数的一个等价类。由此可知，$L^1(\mathbb{R}^d)$ 中元素 $f$ 的范数 $\|f\|$ 与等价类中所选的可积函数代表元无关。此外，$L^1(\mathbb{R}^d)$ 仍是向量空间。以下命题总结了这一点及其他直接可得的事实。

**命题 2.1**：设 $f,g\in L^1(\mathbb{R}^d)$，则：

- (i) 对所有 $a\in\mathbb{C}$，$\|af\|_{L^1(\mathbb{R}^d)}=|a|\,\|f\|_{L^1(\mathbb{R}^d)}$。
- (ii) $\|f+g\|_{L^1(\mathbb{R}^d)}\le\|f\|_{L^1(\mathbb{R}^d)}+\|g\|_{L^1(\mathbb{R}^d)}$。
- (iii) $\|f\|_{L^1(\mathbb{R}^d)}=0$ 当且仅当 $f=0$ 几乎处处。
- (iv) $d(f,g)=\|f-g\|_{L^1(\mathbb{R}^d)}$ 在 $L^1(\mathbb{R}^d)$ 上定义一个度量。
- (iv) 的意思是，$d$ 满足以下条件：对所有可积函数 $f,g$，都有 $d(f,g)\ge0$，且 $d(f,g)=0$ 当且仅当 $f=g$ 几乎处处；此外 $d(f,g)=d(g,f)$，最后，$d$ 满足三角不等式$$d(f,g)\le d(f,h)+d(h,g)\qquad\text{对所有 }f,g,h\in L^1(\mathbb{R}^d).$$

称度量空间 $(V,d)$ 是**完备**的，如果对其中每个 Cauchy 列 $\{x_k\}$（即当 $k,\ell\to\infty$ 时 $d(x_k,x_\ell)\to0$），都存在 $x\in V$，使得 $x_k\to x$；这里的收敛是指$$d(x_k,x)\to0,\qquad\text{当 }k\to\infty.$$证明下一个重要定理之后，我们就实现了将黎曼可积函数空间完备化的主要目标。

<sup>2</sup> 本章只考虑 $L^1$ 范数，因而常将 $\|f\|_{L^1}$ 简记为 $\|f\|$。之后还会考虑其他范数，届时会相应修改记号。

**定理 2.2（Riesz–Fischer）**：向量空间 $L^1$ 在其度量下完备。

*证明*：设 $\{f_n\}$ 是范数意义下的 Cauchy 列，即当 $n,m\to\infty$ 时 $\|f_n-f_m\|\to0$。证明思路是从 $\{f_n\}$ 中抽取一个子列，使它几乎处处收敛到某个 $f$，并且也在范数下收敛到 $f$。

理想情况下，$\{f_n\}$ 几乎处处收敛到某个极限 $f$，随后证明该列也在范数下收敛到 $f$。遗憾的是，一般的 Cauchy 列并不必然几乎处处收敛（见练习 12）。关键在于，若范数收敛得足够快，就能推出几乎处处收敛；而这可通过选取原列的适当子列做到。

事实上，取子列 $\{f_{n_k}\}_{k=1}^{\infty}$，使得$$\|f_{n_{k+1}}-f_{n_k}\|\le2^{-k}\qquad\text{对所有 }k\ge1.$$这样的子列存在，因为对于某个 $N(\epsilon)$，只要 $n,m\ge N(\epsilon)$ 就有 $\|f_n-f_m\|\le\epsilon$；因此可以取 $n_k=N(2^{-k})$。现在考虑下面的级数，并将证明其收敛：$$f(x)=f_{n_1}(x)+\sum_{k=1}^{\infty}\bigl(f_{n_{k+1}}(x)-f_{n_k}(x)\bigr),$$并且$$g(x)=|f_{n_1}(x)|+\sum_{k=1}^{\infty}|f_{n_{k+1}}(x)-f_{n_k}(x)|.$$注意到$$\int|f_{n_1}|+\sum_{k=1}^{\infty}\int|f_{n_{k+1}}-f_{n_k}| \le\int|f_{n_1}|+\sum_{k=1}^{\infty}2^{-k}<\infty.$$因此由单调收敛定理，$g$ 可积；又因 $|f|\le g$，$f$ 也可积。特别地，定义 $f$ 的级数几乎处处收敛。由于该级数的部分和恰好是 $f_{n_k}$（这是望远镜级数的构造所致），可知$$f_{n_k}(x)\longrightarrow f(x)\quad\text{几乎处处}.$$

为证明 $f_{n_k}$ 也在 $L^1$ 中收敛到 $f$，只需注意到对所有 $k$ 都有 $|f-f_{n_k}|\le g$，然后应用控制收敛定理，得到当 $k\to\infty$ 时 $\|f_{n_k}-f\|_{L^1}\to0$。

证明的最后一步是利用 $\{f_n\}$ 为 Cauchy 列。给定 $\epsilon>0$，存在 $N$，使得当 $n,m>N$ 时 $\|f_n-f_m\|<\epsilon/2$。选取 $n_k>N$ 且满足 $\|f_{n_k}-f\|<\epsilon/2$，则由三角不等式，只要 $n>N$，就有$$\|f_n-f\|\le\|f_n-f_{n_k}\|+\|f_{n_k}-f\|<\epsilon.$$因此 $\{f_n\}$ 在 $L^1$ 中收敛到 $f$，定理得证。$\square$

由于每个范数收敛的序列都是该范数下的 Cauchy 列，定理证明中的论证给出以下结论。

**推论 2.3**：若 $\{f_n\}_{n=1}^{\infty}$ 在 $L^1$ 中收敛到 $f$，则存在子列 $\{f_{n_k}\}_{k=1}^{\infty}$，使得$$f_{n_k}(x)\to f(x)\quad\text{几乎处处}.$$

若可积函数族 $\mathcal G$ 满足：对任意 $f\in L^1$ 和 $\epsilon>0$，都存在 $g\in\mathcal G$ 使 $\|f-g\|_{L^1}<\epsilon$，则称 $\mathcal G$ 在 $L^1$ 中稠密。幸运的是，我们熟悉的许多函数族在 $L^1$ 中稠密，下面的定理将给出其中一些。当需要证明关于可积函数的某个事实或恒等式时，这些函数族很有用。此时常用的一般原则是：先在更受限制的函数类（例如下面定理中的函数）上证明结果往往更容易，再通过稠密性（或极限）论证推广到一般情形。

**定理 2.4**：以下函数族在 $L^1(\mathbb{R}^d)$ 中稠密：

- (i) 简单函数；
- (ii) 阶梯函数；
- (iii) 紧支集连续函数。

*证明*：设 $f$ 是 $\mathbb{R}^d$ 上的可积函数。首先可假设 $f$ 为实值函数，因为可以分别逼近其实部和虚部。此时写作 $f=f^+-f^-$，其中 $f^+,f^-\ge0$，因此只需在 $f\ge0$ 的情形证明定理。

证明 (i)：由第一章定理 4.1，存在一列非负简单函数 $\{\varphi_k\}$，使得 $\varphi_k$ 逐点递增到 $f$。由控制收敛定理（事实上只用单调收敛定理也足够），$$\|f-\varphi_k\|_{L^1}\longrightarrow0\quad\text{当 }k\to\infty.$$因此存在简单函数可在 $L^1$ 范数下任意逼近 $f$。

证明 (ii)：由 (i)，只需用阶梯函数逼近简单函数。回忆简单函数是有限个有限测度集合的特征函数的线性组合，所以只需证明：若 $E$ 是这样的集合，则存在阶梯函数 $\psi$，使 $\|\chi_E-\psi\|_{L^1}$ 足够小。然而，这个论证已在第一章定理 4.3 的证明中完成。该证明给出一族几乎不交的矩形 $\{R_j\}$，使得 $m(E\triangle\bigcup_{j=1}^{M}R_j)\le2\epsilon$。因此 $\chi_E$ 与 $\psi=\sum_j\chi_{R_j}$ 至多在一个测度为 $2\epsilon$ 的集合上不同，从而 $\|\chi_E-\psi\|_{L^1}<2\epsilon$。

证明 (iii)：由 (ii)，只需在 $f$ 是矩形特征函数时证明结论。在一维情形，设 $f$ 是区间 $[a,b]$ 的特征函数。可取连续分段线性函数 $g$，定义为$$g(x)= \begin{cases} 1,&a\le x\le b,\\ 0,&x\le a-\epsilon\text{ 或 }x\ge b+\epsilon, \end{cases}$$并令 $g$ 在区间 $[a-\epsilon,a]$ 和 $[b,b+\epsilon]$ 上为线性函数。于是 $\|f-g\|_{L^1}<2\epsilon$。在 $d$ 维情形，矩形的特征函数是若干区间特征函数的乘积。因此所需的紧支集连续函数就是上述 $g$ 型函数的乘积。$\square$

上述 $L^1(\mathbb{R}^d)$ 的结果可直接推广到任意固定的正测度子集 $E$。事实上，若这样的 $E$ 给定，就可以定义 $L^1(E)$，并进行与 $L^1(\mathbb{R}^d)$ 类似的论证。更方便的做法是将 $E$ 上任意函数 $f$ 延拓为 $\widetilde f$，令 $\widetilde f=f$ 于 $E$ 上、$\widetilde f=0$ 于 $E^c$ 上，并定义 $\|f\|_{L^1(E)}=\|\widetilde f\|_{L^1(\mathbb{R}^d)}$。此时命题 2.1 和定理 2.2 的对应结论也对空间 $L^1(E)$ 成立。

### 不变性

若 $f$ 定义在 $\mathbb{R}^d$ 上，向量 $h\in\mathbb{R}^d$ 对 $f$ 的平移定义为 $f_h(x)=f(x-h)$。下面考察可积函数平移的一些基本性质。

首先是积分的平移不变性：若 $f$ 可积，则 $f_h$ 也可积，且$$\int_{\mathbb{R}^d}f(x-h)\,dx=\int_{\mathbb{R}^d}f(x)\,dx.\quad (4)$$先验证 $f=\chi_E$（$E$ 是可测集）的情形。此时显然 $f_h=\chi_{E_h}$，其中 $E_h=\{x+h:x\in E\}$。由于 $m(E_h)=m(E)$（见第一章第 3 节），结论成立。由线性性，式 (4) 对所有简单函数成立。接着设 $f\ge0$，并取一列几乎处处逐点递增到 $f$ 的简单函数 $\{\varphi_n\}$（由上一章定理 4.1，这样的序列存在）。此时 $\{(\varphi_n)_h\}$ 是一列简单函数，几乎处处逐点递增到 $f_h$；由单调收敛定理，式 (4) 在此情形成立。于是若 $f$ 是复值可积函数，则 $\int_{\mathbb{R}^d}|f(x-h)|\,dx=\int_{\mathbb{R}^d}|f(x)|\,dx$，从而 $f_h\in L^1(\mathbb{R}^d)$ 且 $\|f_h\|=\|f\|$。最后由定义可知，只要 $f\in L^1$，式 (4) 就成立。

顺便说，利用 Lebesgue 测度在伸缩变换与反射下的相应变换性质（第一章第 3 节），以同样方式可证明：若 $f(x)$ 可积，则对 $\delta>0$，$f(\delta x)$ 以及 $f(-x)$ 也可积，并且$$\delta^d\int_{\mathbb{R}^d}f(\delta x)\,dx=\int_{\mathbb{R}^d}f(x)\,dx, \qquad \int_{\mathbb{R}^d}f(-x)\,dx=\int_{\mathbb{R}^d}f(x)\,dx.\quad (5)$$

这里暂且记下上述不变性的两个有用推论，以备后用。

- (i) 设 $f,g$ 是 $\mathbb{R}^d$ 上的可测函数，并且对某个固定的 $x\in\mathbb{R}^d$，函数 $y\mapsto f(x-y)g(y)$ 可积。则 $y\mapsto f(y)g(x-y)$ 也可积，并且$$\int_{\mathbb{R}^d}f(x-y)g(y)\,dy =\int_{\mathbb{R}^d}f(y)g(x-y)\,dy.\quad (6)$$这是由式 (4)、(5) 以及变量替换 $y\mapsto x-y$ 得到的；此替换是平移与反射的复合。式 (6) 左侧的积分记为 $(f*g)(x)$，称为 $f$ 与 $g$ 的**卷积**。因此式 (6) 表明卷积运算满足交换律。
- (ii) 由式 (5)，对所有 $\epsilon>0$，有$$\int_{|x|\ge\epsilon}\frac{dx}{|x|^a} =\epsilon^{-a+d}\int_{|x|\ge1}\frac{dx}{|x|^a} \qquad\text{只要 }a>d;\quad (7)$$并且$$\int_{|x|\le\epsilon}\frac{dx}{|x|^a} =\epsilon^{-a+d}\int_{|x|\le1}\frac{dx}{|x|^a} \qquad\text{只要 }a<d.\quad (8)$$由推论 1.10 后的论证还可看出，相应地，当 $a>d$ 时 $\int_{|x|\ge1}|x|^{-a}\,dx$ 有限；当 $a<d$ 时 $\int_{|x|\le1}|x|^{-a}\,dx$ 有限。

### 平移与连续性

下面考察 $f$ 的连续性与平移 $f_h$ 随 $h$ 变化的关系。对任意给定的 $x\in\mathbb{R}^d$，$h\to0$ 时 $f_h(x)\to f(x)$ 等价于 $f$ 在点 $x$ 连续。

但是，一个一般的可积函数甚至可能在每一点都不连续，即使允许在零测集上修改它；见练习 15。尽管如此，任意 $f\in L^1(\mathbb{R}^d)$ 都具有一种整体连续性，这种连续性在范数意义下成立。

**命题 2.5**：若 $f\in L^1(\mathbb{R}^d)$，则$$\|f_h-f\|_{L^1}\longrightarrow0\qquad\text{当 }h\to0.$$

证明直接来自定理 2.4 所述的紧支集连续函数对可积函数的逼近。事实上，给定 $\epsilon>0$，可取这样的函数 $g$，使得 $\|f-g\|<\epsilon$。现在$$f_h-f=(g_h-g)+(f_h-g_h)-(f-g).$$然而 $\|f_h-g_h\|=\|f-g\|<\epsilon$。另一方面，由于 $g$ 连续且有紧支集，显然$$\|g_h-g\|=\int_{\mathbb{R}^d}|g(x-h)-g(x)|\,dx\longrightarrow0 \quad\text{当 }h\to0.$$因此，若 $|h|<\delta$ 且 $\delta$ 充分小，就有 $\|g_h-g\|<\epsilon$，从而只要 $|h|<\delta$，便有 $\|f_h-f\|<3\epsilon$。$\square$
