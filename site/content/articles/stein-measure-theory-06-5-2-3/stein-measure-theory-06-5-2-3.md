---
title: Real Analysis 第六章 5.2 最大遍历定理与 5.3 逐点遍历定理
date: 2026-10-20T18:48:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 38
---

# 6 抽象测度与积分理论

### 5.2 最大遍历定理

现在转向平均值 (19) 几乎处处收敛的问题。与第三章微分定理中出现的平均值类似，处理这种逐点极限的关键在于估计相应的极大函数。此处定义
$$
\tag{23}
f^*(x)=\sup_{1\leq m<\infty}\frac1m\sum_{k=0}^{m-1}|f(\tau^k(x))|.
$$

**定理 5.3**：只要 $f\in L^1(X,\mu)$，极大函数 $f^*(x)$ 对几乎处处的 $x$ 都有限。此外，存在一个普适常数 $A$，使得对所有 $\alpha>0$，
$$
\tag{24}
\mu(\{x:f^*(x)>\alpha\})\leq\frac{A}{\alpha}\|f\|_{L^1(X,\mu)}.
$$
此定理有几种证明。我们选择的证明强调它与第三章第 1.1 节极大函数之间的紧密联系；实际上，将由该章的一维情形推出本定理。此论证给出 (24) 中的常数 $A=6$。另一种论证可以得到 $A=1$，但这一改进对下文并不重要。

开始证明前，先作几点准备。注意，此处的函数 $f^*$ 自动可测，因为它是可数个可测函数的上确界。此外，可以假设 $f$ 非负，否则可用 $|f|$ 代替。

*步骤 1：* $X=\mathbb Z$，且 $\tau:n\mapsto n+1$ 的情形。对 $\mathbb Z$ 上每个函数 $f$，考虑将其延拓到 $\mathbb R$ 上的函数 $\widetilde f$：若 $n\leq x<n+1$ 且 $n\in\mathbb Z$，则令 $\widetilde f(x)=f(n)$。（见图 2。）

![将 f 延拓到实数轴](images/第六章-图2-f到R的分段常值延拓.png)

图 2：将 $f$ 延拓到 $\mathbb R$。

类似地，对 $E\subset\mathbb Z$，令 $\widetilde E$ 表示 $\mathbb R$ 中的集合 $\widetilde E=\bigcup_{n\in E}[n,n+1)$。根据这些定义，$m(\widetilde E)=\#(E)$，且 $\int_{\mathbb R}\widetilde f(x)\,dx=\sum_{n\in\mathbb Z}f(n)$，因此 $\|\widetilde f\|_{L^1(\mathbb R)}=\|f\|_{L^1(\mathbb Z)}$。这里 $m$ 是 $\mathbb R$ 上的 Lebesgue 测度，$\#$ 是 $\mathbb Z$ 上的计数测度。还注意到
$$\sum_{k=0}^{m-1}f(n+k)=\int_0^m\widetilde f(n+t)\,dt.$$
然而，当 $x\in[n,n+1)$ 时，$\int_0^m\widetilde f(n+t)\,dt\leq\int_{-1}^{m}\widetilde f(x+t)\,dt$。因此，
$$\frac1m\sum_{k=0}^{m-1}f(n+k)\leq\frac{m+1}{m}\cdot\frac1{m+1}\int_{-1}^{m}\widetilde f(x+t)\,dt.$$
对上式取所有 $m\geq1$ 的上确界，并注意 $(m+1)/m\leq2$，得到
$$
\tag{25}
f^*(n)\leq2(\widetilde f)^*(x),\qquad x\in[n,n+1).
$$
此处记号说明如下：$f^*(n)$ 表示由 (23) 定义的 $\mathbb Z$ 上 $f$ 的极大函数，其中 $f(\tau^k(n))=f(n+k)$；而 $(\widetilde f)^*$ 表示第三章中对延拓函数 $\widetilde f$ 定义的极大函数。由 (25)，
$$\#(\{n:f^*(n)>\alpha\})\leq m(\{x\in\mathbb R:(\widetilde f)^*(x)>\alpha/2\}).$$
根据 $\mathbb R$ 上的极大定理，右边不超过 $\frac{A'}{\alpha/2}\int\widetilde f(x)\,dx=\frac{2A'}{\alpha}\|\widetilde f\|_{L^1(\mathbb R)}$。该定理中的常数 $A'$（原章记作 $A$）可取为 $3$。因此
$$
\tag{26}
\#(\{n:f^*(n)>\alpha\})\leq\frac6\alpha\|f\|_{L^1(\mathbb Z)},
$$
这里用了 $\|\widetilde f\|_{L^1(\mathbb R)}=\|f\|_{L^1(\mathbb Z)}$。这就证明了 $X=\mathbb Z$ 的特殊情形。

*步骤 2：* 一般情形。我们将用一个巧妙的办法，把刚才证明的 $\mathbb Z$ 上的结果“迁移”到一般情形。对每个正整数 $N$，考虑截断极大函数
$$f_N^*(x)=\sup_{1\leq m\leq N}\frac1m\sum_{k=0}^{m-1}f(\tau^k(x)).$$
因为 $\{f_N^*(x)\}$ 随 $N$ 递增，且对每个 $x$ 都有 $\lim_{N\to\infty}f_N^*(x)=f^*(x)$，只须证明
$$
\tag{27}
\mu(\{x:f_N^*(x)>\alpha\})\leq\frac{A}{\alpha}\|f\|_{L^1(X,\mu)},
$$
其中常数 $A$ 与 $N$ 无关。令 $N\to\infty$ 即可得到所需结果。

因此我们估计 $f_N^*$，并为简化记号将其仍记作 $f^*$，省略下标 $N$。论证将比较 $f^*$ 与 $\mathbb Z$ 上相应的极大函数。为明确下式，暂时把后一个极大函数记为 $M(f)$：对 $\mathbb Z$ 上的非负函数 $f$，定义
$$M(f)(n)=\sup_{1\leq m}\frac1m\sum_{k=0}^{m-1}f(n+k).$$

现在从 $X$ 上一个可积函数 $f$ 出发，在 $X\times\mathbb Z$ 上定义函数 $F$：
$$F(x,n)=\begin{cases}f(\tau^n(x)),&n\geq0,\\0,&n<0.\end{cases}$$
于是
$$A_m(f)(x)=\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))=\frac1m\sum_{k=0}^{m-1}F(x,k).$$
在上式中用 $\tau^n(x)$ 代替 $x$；由于 $\tau^k(\tau^n(x))=\tau^{n+k}(x)$，有
$$A_m(f)(\tau^n(x))=\frac1m\sum_{k=0}^{m-1}F(x,n+k).$$

固定一个较大的正整数 $a$，令 $b=a+N$。再在 $X\times\mathbb Z$ 上定义截断函数 $F_b$：当 $n<b$ 时 $F_b(x,n)=F(x,n)$，否则 $F_b(x,n)=0$。若 $m\leq N$ 且 $n<a$，则
$$A_m(f)(\tau^n(x))=\frac1m\sum_{k=0}^{m-1}F_b(x,n+k).$$
因此
$$
\tag{28}
f^*(\tau^n(x))\leq M(F_b)(x,n),\qquad n<a.
$$
（回忆，此处的 $f^*$ 实际上是 $f_N^*$。）这就是我们所需的两个极大函数之间的比较。现在令 $E_\alpha=\{x:f^*(x)>\alpha\}$。由 $\tau$ 保测，$\mu(\{x:f^*(\tau^n(x))>\alpha\})=\mu(E_\alpha)$。所以在乘积空间 $X\times\mathbb Z$ 上，集合 $\{(x,n):f^*(\tau^n(x))>\alpha,\ 0\leq n<a\}$ 的乘积测度 $\mu\times\#$ 等于 $a\mu(E_\alpha)$。但由 (28)，该集合的 $\mu\times\#$ 测度不超过
$$\int_X\#(\{n\in\mathbb Z:M(F_b)(x,n)>\alpha\})\,d\mu(x).$$
由 $\mathbb Z$ 上的极大估计 (26)，上式中的被积函数不超过
$$\frac{A}{\alpha}\|F_b(x,n)\|_{L^1(\mathbb Z)}=\frac{A}{\alpha}\sum_{n=0}^{b-1}f(\tau^n(x)),$$
其中 $A=6$。对其在 $X$ 上积分，并回忆 $\int_Xf(\tau^n(x))\,d\mu=\int_Xf(x)\,d\mu$，便得到
$$a\mu(E_\alpha)\leq\frac{A}{\alpha}b\|f\|_{L^1(X)}=\frac{A}{\alpha}(a+N)\|f\|_{L^1(X)}.$$
所以 $\mu(E_\alpha)\leq\frac{A}{\alpha}(1+N/a)\|f\|_{L^1(X)}$。令 $a\to\infty$，得到估计 (27)。最后再令 $N\to\infty$，证明完成。

### 5.3 逐点遍历定理

我们将研究的最后一个极限定理是逐点（或称个体）遍历定理，它结合了前两个定理的思想。此处假设测度空间 $(X,\mu)$ 有限较为方便；于是可将测度规范化，使 $\mu(X)=1$。

**定理 5.4**：设 $f$ 在 $X$ 上可积。那么对几乎处处的 $x\in X$，当 $m\to\infty$ 时，平均值 $A_m(f)=\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))$ 收敛到某个极限。

**推论 5.5**：若以 $P'(f)$ 记上述极限，则
$$\int_X|P'(f)(x)|\,d\mu(x)\leq\int_X|f(x)|\,d\mu(x).$$
此外，当 $f\in L^2(X,\mu)$ 时，$P'(f)=P(f)$。

证明思路如下：首先证明对 $L^1(X,\mu)$ 中一个稠密的函数类，$A_m(f)$ 几乎处处收敛到极限；再利用最大定理证明这蕴含所有可积函数的结论。

先注意，由于 $X$ 的总测度为 $1$，有 $L^2(X,\mu)\subset L^1(X,\mu)$、$\|f\|_{L^1}\leq\|f\|_{L^2}$，并且 $L^2(X,\mu)$ 在 $L^1(X,\mu)$ 中稠密。事实上，若 $f\in L^1$，定义函数列 $\{f_n\}$：当 $|f(x)|\leq n$ 时 $f_n(x)=f(x)$，否则 $f_n(x)=0$。显然每个 $f_n\in L^2$，而由控制收敛定理，$\|f-f_n\|_{L^1}\to0$。

现在给定可积函数 $f$ 和任意 $\epsilon>0$，我们将证明可以写成 $f=F+H$，其中 $\|H\|_{L^1}<\epsilon$，且 $F=F_0+(I-T)G$，其中 $F_0,G\in L^2$，并且 $T(F_0)=F_0$（此处 $T(F_0)(x)=F_0(\tau(x))$）。为得到此分解，先写成 $f=f'+h'$，其中 $f'\in L^2$ 且 $\|h'\|_{L^1}<\epsilon/2$；由上面 $L^2$ 在 $L^1$ 中的稠密性，这样做是可能的。接着，由引理 5.2，$L^2$ 中的子空间 $S$ 与 $\overline{S_1}$ 互为正交补，故可找到 $F_0\in S$、$F_1\in S_1$，使 $\|f'-(F_0+F_1)\|_{L^2}<\epsilon/2$。由于 $F_1\in S_1$，它自动具有 $F_1=(I-T)G$ 的形式。因此 $f=F+H$，其中 $F=F_0+(I-T)G$，$H=h+h'$，且 $\|h\|_{L^2}<\epsilon/2$。于是 $\|H\|_{L^1}\leq\|h\|_{L^1}+\|h'\|_{L^1}$；由于 $\|h\|_{L^1}\leq\|h\|_{L^2}<\epsilon/2$，所需分解成立。

如同定理 5.1 的证明中已经看到，$A_m(F)=A_m(F_0)+A_m((I-T)G)=F_0+\frac1m(G-T^m(G))$。注意当 $m\to\infty$ 时，$\frac1mT^m(G)=\frac1mG(\tau^m(x))$ 对几乎处处的 $x\in X$ 趋于零。事实上，由单调收敛定理，级数 $\sum_{m=1}^{\infty}\frac1{m^2}|G(\tau^m(x))|^2$ 几乎处处收敛，因为其在 $X$ 上的积分为
$$\sum_{m=1}^{\infty}\frac1{m^2}\|T^mG\|_{L^2}^2=\|G\|_{L^2}^2\sum_{m=1}^{\infty}\frac1{m^2}<\infty.$$
因此 $A_m(F)(x)$ 对几乎处处的 $x\in X$ 收敛。

最后，为证明 $A_m(f)(x)$ 也相应收敛，仿照第三章定理 1.3，令
$$E_\alpha=\left\{x:\lim_{N\to\infty}\sup_{n,m\geq N}|A_n(f)(x)-A_m(f)(x)|>\alpha\right\}.$$
只须证明对所有 $\alpha>0$，$\mu(E_\alpha)=0$。然而，$A_n(f)-A_m(f)=A_n(F)-A_m(F)+A_n(H)-A_m(H)$，而 $A_m(F)(x)$ 几乎处处收敛，故 $E_\alpha$ 中几乎每一点都属于
$$E'_{\alpha}=\left\{x:\sup_{n,m\geq N}|A_n(H)(x)-A_m(H)(x)|>\alpha\right\}$$
（对充分大的 $N$）。于是 $\mu(E_\alpha)\leq\mu\left(\left\{x:2\sup_m|A_m(H)(x)|>\alpha\right\}\right)$。由定理 5.3，右边不超过 $\frac{A}{\alpha/2}\|H\|_{L^1}\leq\frac{2\epsilon A}{\alpha}$。由于 $\epsilon$ 任意，$\mu(E_\alpha)=0$。因此对几乎处处的 $x$，$A_m(f)(x)$ 是 Cauchy 列，定理得证。

为证明推论，先观察若 $f\in L^2(X)$，由定理 5.1，$A_m(f)$ 在 $L^2$ 范数下收敛到 $P(f)$，故存在子列几乎处处收敛到该极限；这说明此时 $P(f)=P'(f)$。接着，对任意可积的 $f$，
$$\int_X|A_m(f)|\,d\mu\leq\frac1m\sum_{k=0}^{m-1}\int_X|f(\tau^k(x))|\,d\mu(x)=\int_X|f(x)|\,d\mu(x).$$
由于 $A_m(f)\to P'(f)$ 几乎处处，由 Fatou 引理得到 $\int_X|P'(f)(x)|\,d\mu(x)\leq\int_X|f(x)|\,d\mu(x)$。推论也得证。（原文此处左端微分记号印作 $dx$；按空间的一般测度及本式右侧应为 $d\mu$。）

可以证明，即便去掉 $X$ 测度有限的假设，定理和推论的结论仍成立。为得到这一更一般结论所需的论证修改见练习 26。
