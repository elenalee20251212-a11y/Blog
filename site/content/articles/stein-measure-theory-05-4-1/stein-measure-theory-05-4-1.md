---
title: Real Analysis 第五章 4 Dirichlet 原理与调和函数
date: 2026-10-20T16:19:32.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 28
---

# 5 Hilbert 空间：若干例子

## 4* Dirichlet 原理

上一节讨论的 Dirichlet 问题，是要寻找一个函数，使它在给定边界温度分布的边界上取指定值。具体地，若 $\Omega$ 是 $\mathbb R^2$ 中的有界开集，$f$ 是边界 $\partial\Omega$ 上的连续函数，我们希望找到函数 $u(x_1,x_2)$ 满足
$$
\tag{19}
\begin{cases}
\Delta u=0,&\text{在 }\Omega\text{ 中},\\
u=f,&\text{在 }\partial\Omega\text{ 上}.
\end{cases}
$$
也就是说，我们需要确定一个在 $\Omega$ 中二次连续可微、拉普拉斯算子<sup>10</sup>为零，并且在 $\overline\Omega$ 上连续且满足 $u|_{\partial\Omega}=f$ 的函数。

在 $\Omega$ 或 $f$ 满足某些特殊对称条件时，有时能显式写出问题的解。例如，若 $\Omega$ 是单位圆盘，则
$$u(re^{i\theta})=\frac1{2\pi}\int_{-\pi}^{\pi}f(\varphi)P_r(\theta-\varphi)\,d\varphi,$$
其中 $P_r$ 是圆盘的 Poisson 核。第一、二册还给出了一些无界区域上 Dirichlet 问题解的显式公式。例如，若 $\Omega$ 是上半平面，则
$$u(x,y)=\int_{\mathbb R}P_y(x-t)f(t)\,dt,$$
其中 $P_y(x)$ 是上半平面相应的 Poisson 核。条带区域也有相似的卷积公式。此外，利用保角映射也可以显式求解某些区域上的 Dirichlet 问题<sup>11</sup>。

一般而言，解并不能显式写出，因而必须寻找其他方法。早期使用的一种思路在数学和物理中具有广泛用途：为求系统的平衡状态，人们尝试使适当的“能量”或“作用量”最小化。在这里，相应的能量是 Dirichlet 积分，对适当的函数 $U$ 定义为
$$D(U)=\int_\Omega|\nabla U|^2=\int_\Omega\left(\left|\frac{\partial U}{\partial x_1}\right|^2+\left|\frac{\partial U}{\partial x_2}\right|^2\right)\,dx_1dx_2.$$
它与第一册第三、六章中振动弦的“势能”表达式相似。

Dirichlet 原理也构成 Riemann 著名映射定理证明的基础。R. Courant 在谈到这段早期历史时写道：早在 Riemann 天才崛起之前，C. F. Gauss 与 W. Thompson 就已注意到，对于 $x,y$ 平面中区域 $G$ 上的调和微分方程 $\Delta u=u_{xx}+u_{yy}=0$ 的边值问题，可以将其化为在区域 $G$ 上使积分 $D[\varphi]$ 最小化的问题，其中参与比较的函数 $\varphi$ 具有预先指定的边界值。由于 $D[\varphi]$ 为正，人们认为后一问题必有解，因而前一问题也必有解。Riemann 在 Dirichlet 的讲座中作为学生时深受这一有说服力论证的吸引；不久之后，他便以“Dirichlet 原理”之名，在更广泛而引人注目的场合运用了它，并将其作为新几何函数论的根基。

人们曾认为，以下简单观察足以证明 Dirichlet 原理的应用。

**命题 4.1**：假设存在函数 $u\in C^2(\overline\Omega)$，使得在所有满足 $U|_{\partial\Omega}=f$ 的 $U\in C^2(\overline\Omega)$ 中，$u$ 使 $D(U)$ 取最小值。那么 $u$ 在 $\Omega$ 中调和。

*证明*：对 $C^2(\overline\Omega)$ 中的函数 $F,G$，定义内积
$$\langle F,G\rangle=\int_\Omega\left(\frac{\partial F}{\partial x_1}\overline{\frac{\partial G}{\partial x_1}}+\frac{\partial F}{\partial x_2}\overline{\frac{\partial G}{\partial x_2}}\right)\,dx_1dx_2.$$
于是 $D(u)=\langle u,u\rangle$。若 $v\in C^2(\overline\Omega)$ 且 $v|_{\partial\Omega}=0$，那么对任意实数 $\epsilon$，都有
$$
D(u+\epsilon v)\ge D(u).
$$
因为 $u+\epsilon v$ 与 $u$ 具有相同的边界值，而 $u$ 使 Dirichlet 积分最小。然而
$$D(u+\epsilon v)=D(u)+\epsilon^2D(v)+\epsilon\langle u,v\rangle+\epsilon\langle v,u\rangle.$$
于是
$$
\epsilon^2D(v)+\epsilon\langle u,v\rangle+\epsilon\langle v,u\rangle\ge0.
$$
由于 $\epsilon$ 可以为正也可以为负，这只有在 $\operatorname{Re}\langle u,v\rangle=0$ 时才可能成立。同理，考虑扰动 $u+i\epsilon v$，可得 $\operatorname{Im}\langle u,v\rangle=0$，所以 $\langle u,v\rangle=0$。分部积分给出
$$0=\langle u,v\rangle=-\int_\Omega(\Delta u)\overline v\,dx,$$
对所有满足 $v|_{\partial\Omega}=0$ 的 $v\in C^2(\overline\Omega)$ 都成立。这推出 $\Delta u=0$ 于 $\Omega$ 中；当然，$u$ 在边界上等于 $f$。$\square$

然而，后来人们对 Dirichlet 原理提出了若干严重异议。第一项异议来自 Weierstrass：他指出，并未说明（也未证明）Dirichlet 积分的极小函数存在，因此命题 4.1 所隐含的比较问题可能根本没有获胜者。他以一个较简单的一维问题作类比：在满足 $\varphi(-1)=-1$、$\varphi(1)=1$ 的所有 $[-1,1]$ 上的 $C^1$ 函数中，使积分
$$D(\varphi)=\int_{-1}^1|x\varphi'(x)|^2\,dx$$
最小化。该积分所能达到的下确界为零。为验证这一点，取光滑单调不减函数 $\psi$，使得当 $x\ge1$ 时 $\psi(x)=1$，当 $x\le-1$ 时 $\psi(x)=-1$。对每个 $0<\epsilon<1$，定义
$$\varphi_\epsilon(x)=\begin{cases}1,&\epsilon\le x,\\\psi(x/\epsilon),&-\epsilon<x<\epsilon,\\-1,&x\le-\epsilon.\end{cases}$$
则 $\varphi_\epsilon$ 满足所要求的边界条件。若 $M$ 是 $\psi'$ 的一个上界，则
$$
\begin{aligned}
D(\varphi_\epsilon)&=\int_{-\epsilon}^{\epsilon}|x|^2|\epsilon^{-1}\psi'(x/\epsilon)|^2\,dx\\
&\le\int_{-\epsilon}^{\epsilon}|\psi'(x/\epsilon)|^2\,dx\\
&\le2\epsilon M^2.
\end{aligned}
$$
令 $\epsilon\to0$，便知积分 $D(\varphi)$ 的下确界为零。然而这一最小值不能由满足边界条件的 $C^1$ 函数取得，因为 $D(\varphi)=0$ 会推出 $\varphi'(x)=0$，从而 $\varphi$ 为常数。

Hadamard 提出了另一项异议：即使边值问题的解 $u$ 存在，$D(u)$ 也可能为无穷大；因此，实际上可能根本没有符合条件的竞争函数！为说明这一点，回到圆盘，考虑函数
$$f(\theta)=f_\alpha(\theta)=\sum_{n=0}^{\infty}2^{-n\alpha}e^{i2^n\theta},\qquad \alpha>0.$$
它在第一册第四章中出现过；该章证明，当 $\alpha\le1$ 时，$f_\alpha$ 连续但处处不可微。边界值为 $f_\alpha$ 的单位圆盘 Dirichlet 问题的解由 Poisson 积分给出：
$$u(r,\theta)=\sum_{n=0}^{\infty}r^{2^n}2^{-n\alpha}e^{i2^n\theta}.$$
使用极坐标可得
$$\left|\frac{\partial u}{\partial x_1}\right|^2+\left|\frac{\partial u}{\partial x_2}\right|^2=\left|\frac{\partial u}{\partial r}\right|^2+\frac1{r^2}\left|\frac{\partial u}{\partial\theta}\right|^2.$$
因此，若 $D_\rho$ 是以原点为中心、半径 $0<\rho<1$ 的圆盘，则
$$\iint_{D_\rho}\left(\left|\frac{\partial u}{\partial x_1}\right|^2+\left|\frac{\partial u}{\partial x_2}\right|^2\right)dx_1dx_2=\int_0^\rho\int_0^{2\pi}\left(\left|\frac{\partial u}{\partial r}\right|^2+\frac1{r^2}\left|\frac{\partial u}{\partial\theta}\right|^2\right)\,d\theta\,r\,dr.$$
又有
$$\frac{\partial u}{\partial r}\sim\sum_n2^n2^{-n\alpha}r^{2^n-1}e^{i2^n\theta},\qquad\frac{\partial u}{\partial\theta}\sim\sum_nr^{2^n}2^{-n\alpha}i2^ne^{i2^n\theta}.$$
应用 Parseval 恒等式可得
$$\iint_{D_\rho}\left(\left|\frac{\partial u}{\partial x_1}\right|^2+\left|\frac{\partial u}{\partial x_2}\right|^2\right)dx_1dx_2\approx\int_0^\rho\sum_{n=0}^{\infty}2^{2n+1}2^{-2n\alpha}r^{2^{n+1}-1}\,dr=\sum_{n=0}^{\infty}\rho^{2^{n+1}}2^n2^{-2n\alpha},$$
当 $\rho\to1$ 且 $\alpha\le1/2$ 时，该表达式趋于无穷大。借助练习 20，可以将这项异议表述得更精确。

尽管存在这些重大困难，只要以恰当方式运用，Dirichlet 原理确实能够成立。一个关键认识是：命题证明中出现的竞争函数空间本身是一个预 Hilbert 空间，其内积正是上文所定义的 $\langle\cdot,\cdot\rangle$。所求解属于这一预 Hilbert 空间的完备化，而对其进行分析需要 $L^2$ 理论。Dirichlet 原理初次提出并被使用时，这些思想显然尚未出现。下面将说明如何运用这些额外概念。我们先在一般的 $d$ 维背景下展开论述，最后将这些技巧用于求解二维问题 (19)。作为重要准备，先研究调和函数的一些基本性质。

## 4.1 调和函数

本节中，$\Omega$ 始终表示 $\mathbb R^d$ 的开子集。若函数 $u$ 二次连续可微<sup>12</sup>且满足
$$\Delta u=\sum_{j=1}^d\frac{\partial^2u}{\partial x_j^2}=0,$$
则称 $u$ 在 $\Omega$ 中调和。我们将看到，调和函数可以由若干等价性质刻画<sup>13</sup>。沿用第 3 节的术语，若
$$
\tag{20}
(u,\Delta\psi)=0
$$
对每个 $\psi\in C_0^\infty(\Omega)$ 都成立，则称 $u$ 在 $\Omega$ 中弱调和。注意，式 (20) 左端对任何在紧子集上可积的 $u$ 都有定义。因此，弱调和函数只需几乎处处定义。当然，任何调和函数都是弱调和的。

另一种概念是平均值性质，它推广了第 2 节中全纯函数的恒等式 (9)。若定义在 $\Omega$ 上的连续函数 $u$ 满足
$$
\tag{21}
u(x_0)=\frac1{m(B)}\int_Bu(x)\,dx
$$
其中 $B$ 是任意以 $x_0$ 为中心且闭包 $\overline B$ 包含于 $\Omega$ 的球，则称 $u$ 满足平均值性质。

以下两个定理给出调和函数的另一种刻画，它们的证明彼此密切相关。

**定理 4.2**：若 $u$ 在 $\Omega$ 中调和，则 $u$ 满足平均值性质 (21)。反过来，满足平均值性质的连续函数必为调和函数。

**定理 4.3**：任何在 $\Omega$ 中弱调和的函数 $u$，都可以在一个零测集上作修改，使所得函数在 $\Omega$ 中调和。也就是说，存在调和函数 $\widetilde u$，使得 $\widetilde u(x)=u(x)$ 对几乎处处的 $x\in\Omega$ 成立。由于 $\widetilde u$ 必为连续函数，它由 $u$ 唯一确定。

在证明这两个定理之前，先推出一个值得注意的推论，它是最大值原理的一种形式。

**推论 4.4**：设 $\Omega$ 是有界开集，且 $\partial\Omega=\overline\Omega\setminus\Omega$ 是其边界。若 $u$ 在 $\overline\Omega$ 上连续且在 $\Omega$ 中调和，则
$$\max_{x\in\overline\Omega}|u(x)|=\max_{x\in\partial\Omega}|u(x)|.$$

*证明*：由于 $\overline\Omega$ 与 $\partial\Omega$ 都是紧集且 $u$ 连续，上述两个最大值均能取到。假设 $\max_{x\in\overline\Omega}|u(x)|$ 在内点 $x_0\in\Omega$ 处取到；否则结论显然成立。由平均值性质，$|u(x_0)|\le m(B)^{-1}\int_B|u(x)|\,dx$。若某个 $x'\in B$ 满足 $|u(x')|<|u(x_0)|$，那么在 $x'$ 的某个小邻域内也有严格不等式；又因整个 $B$ 上 $|u(x)|\le|u(x_0)|$，便会得到 $m(B)^{-1}\int_B|u(x)|\,dx<|u(x_0)|$，矛盾。因此每个这样的球 $B$ 中都处处有 $|u(x)|=|u(x_0)|$。这对每个以 $x_0$ 为中心且包含于 $\Omega$ 的球 $B_r$ 都成立。令 $r_0$ 为所有这类半径 $r$ 的上确界，则 $B_{r_0}$ 与边界 $\partial\Omega$ 相交于某点 $\widetilde x$。由于对每个 $r<r_0$，$B_r$ 中都有 $|u(x)|=|u(x_0)|$，由连续性知 $|u(\widetilde x)|=|u(x_0)|$，推论得证。$\square$

现在开始证明两个定理。先建立单位球上的 Green 公式变体，它不显式涉及边界项<sup>14</sup>。这里假设 $u,v,\eta$ 在闭球 $\overline B$ 的某个邻域内二次连续可微，并且 $\eta$ 的支集是 $B$ 的紧子集。

**引理 4.5**：有恒等式
$$\int_B(v\Delta u-u\Delta v)\eta\,dx=\int_Bu(\nabla v\cdot\nabla\eta)-v(\nabla u\cdot\nabla\eta)\,dx.$$
这里 $\nabla u$ 是 $u$ 的梯度，即 $\nabla u=(\partial u/\partial x_1,\partial u/\partial x_2,\ldots,\partial u/\partial x_d)$，且
$$\nabla v\cdot\nabla\eta=\sum_{j=1}^d\frac{\partial v}{\partial x_j}\frac{\partial\eta}{\partial x_j},$$
$\nabla u\cdot\nabla\eta$ 类似定义。

事实上，像证明式 (14) 那样分部积分，得到
$$\int_B\frac{\partial u}{\partial x_j}v\eta\,dx=-\int_Bu\frac{\partial v}{\partial x_j}\eta\,dx-\int_Buv\frac{\partial\eta}{\partial x_j}\,dx.$$
再将 $u$ 换成 $\partial u/\partial x_j$ 重复这一计算，并对 $j$ 求和，得到
$$\int_B(\Delta u)v\eta\,dx=-\int_B(\nabla u\cdot\nabla v)\eta\,dx-\int_B(\nabla u\cdot\nabla\eta)v\,dx.$$
再减去交换 $u,v$ 后得到的对称公式，即得引理。$\square$

下面应用该引理，其中 $u$ 是给定的调和函数，而 $v$ 是以下三个“测试”函数之一：首先取 $v(x)=1$；其次取 $v(x)=|x|^2$；第三，在 $d\ge3$ 时取 $v(x)=|x|^{-d+2}$，在 $d=2$ 时取 $v(x)=\log|x|$。这样选取是因为第一种情形中 $\Delta v=0$，第二种情形中 $\Delta v$ 是非零常数；第三种情形中 $v(x)$ 是“基本解”的常数倍，尤其在 $x\ne0$ 处调和。

先取 $v(x)=1$，并令 $\eta=\eta_\epsilon^+$，其中 $|x|\le1-\epsilon$ 时 $\eta_\epsilon^+(x)=1$，$|x|\ge1$ 时 $\eta_\epsilon^+(x)=0$，且 $|\nabla\eta_\epsilon^+(x)|\le c/\epsilon$。具体地，在 $1-\epsilon\le|x|\le1$ 时令
$$\eta_\epsilon^+(x)=\chi\left(\frac{|x|-1+\epsilon}{\epsilon}\right),$$
其中 $\chi$ 是 $[0,1]$ 上固定的 $C^2$ 函数，在 $[0,1/4]$ 上等于 $1$，在 $[3/4,1]$ 上等于 $0$。$\eta_\epsilon^+$ 的图像见图 3。

![图 3：函数 $\eta_\epsilon^+$](images/第五章-图3.png)

由于 $u$ 调和，引理 4.5 在 $v=1$ 时推出
$$
\tag{22}
\int_B\nabla u\cdot\nabla\eta_\epsilon^+\,dx=0.
$$
再取 $v(x)=|x|^2$，此时 $\Delta v=2d$。令 $\eta=\eta_\epsilon^+$，引理给出
$$2d\int_Bu\eta_\epsilon^+\,dx=\int_B|x|^2(\nabla u\cdot\nabla\eta_\epsilon^+)\,dx-2\int_Bu(x\cdot\nabla\eta_\epsilon^+)\,dx.$$
由于 $\nabla\eta_\epsilon^+$ 的支集位于球壳 $S_\epsilon^+=\{x:1-\epsilon\le|x|\le1\}$ 中，
$$\int_B|x|^2(\nabla u\cdot\nabla\eta_\epsilon^+)\,dx=\int_B(\nabla u\cdot\nabla\eta_\epsilon^+)\,dx+O(\epsilon),$$
故由 (22) 得
$$
\tag{23}
d\int_Bu\,dx=-\lim_{\epsilon\to0}\int_Bu(x\cdot\nabla\eta_\epsilon^+)\,dx.
$$

接着取 $v(x)=|x|^{-d+2}$（$d\ge3$），并计算 $x\ne0$ 时 $\Delta v$，验证它在该处为零。事实上，由 $\partial|x|/\partial x_j=x_j/|x|$ 可得
$$\frac{\partial|x|^a}{\partial x_j}=ax_j|x|^{a-2},\qquad\frac{\partial^2|x|^a}{\partial x_j^2}=a|x|^{a-2}+a(a-2)x_j^2|x|^{a-4}.$$
对 $j$ 求和可得 $\Delta(|x|^a)=[da+a(a-2)]|x|^{a-2}$；当 $a=-d+2$（或 $a=0$）时，该式为零。类似计算表明，当 $d=2$ 且 $x\ne0$ 时，$\Delta(\log|x|)=0$。

现在对这样的 $v$ 应用引理，并取 $\eta=\eta_\epsilon$，其中
$$\eta_\epsilon(x)=\begin{cases}1-\chi(|x|/\epsilon),&|x|\le\epsilon,\\1,&\epsilon\le|x|\le1-\epsilon,\\\eta_\epsilon^+(x)=\chi\left((|x|-1+\epsilon)/\epsilon\right),&1-\epsilon\le|x|\le1.\end{cases}$$
其图像见图 4。处处有 $|\nabla\eta_\epsilon|=O(1/\epsilon)$。$u$ 与 $v$ 在 $\eta_\epsilon$ 的支集内均调和；此时 $\nabla\eta_\epsilon$ 只支撑在单位球面附近（球壳 $S_\epsilon^+$ 中）或原点附近（球 $B_\epsilon=\{|x|<\epsilon\}$ 中）。因此，引理等式右端分为在 $S_\epsilon^+$ 与 $B_\epsilon$ 上的两部分。先考虑 $d\ge3$ 时球壳上的部分：

![图 4：函数 $\eta_\epsilon$](images/第五章-图4.png)
$$\int_{S_\epsilon^+}u\nabla(|x|^{-d+2})\cdot\nabla\eta_\epsilon\,dx-\int_{S_\epsilon^+}|x|^{-d+2}(\nabla u\cdot\nabla\eta_\epsilon^+)\,dx.$$
第一个积分等于 $(-d+2)\int_{S_\epsilon^+}u|x|^{-d}(x\cdot\nabla\eta_\epsilon^+)\,dx$，
由 (23) 可知，当 $\epsilon\to0$ 时它趋于 $c\int_Bu\,dx$，其中 $c=(2-d)d$，因为在 $S_\epsilon^+$ 上 $|x|^{-d}-1=O(\epsilon)$。第二项由 (22) 以及被积函数支集位于 $S_\epsilon^+$ 中这一事实可知，当 $\epsilon\to0$ 时趋于零。$d=2$ 时用 $v(x)=\log|x|$ 作类似论证，可得相同结论，此时 $c=1$。

再考虑原点附近、即 $B_\epsilon$ 上的部分。暂时额外假设 $u(0)=0$。由于调和函数可微，$|x|\to0$ 时有 $u(x)=O(|x|)$。在 $B_\epsilon$ 上的两项中，第一项 $\int_{B_\epsilon}u\nabla(|x|^{-d+2})\cdot\nabla\eta_\epsilon\,dx$ 满足
$$\int_{B_\epsilon}O(\epsilon)|x|^{-d+1}O(1/\epsilon)\,dx\le O\left(\int_{|x|\le\epsilon}|x|^{-d+1}\,dx\right)\le O(\epsilon),$$
其中最后一个估计用到第二章第 2 节的式 (8)。因此该项随 $\epsilon\to0$ 而趋于零。第二项为 $\int_{B_\epsilon}|x|^{-d+2}(\nabla u\cdot\nabla\eta_\epsilon)\,dx$，利用 $\nabla u$ 有界且 $\nabla\eta_\epsilon=O(1/\epsilon)$，可估计为
$$\frac{c_1}{\epsilon}\int_{|x|\le\epsilon}|x|^{-d+2}\,dx\le c_2\epsilon,$$
故也趋于零。$d=2$ 时可作类似论证。由于引理左端在 $\eta_\epsilon$ 的支集上为零，右端的球壳项与原点附近项之和为零；令 $\epsilon\to0$，便得到 $c\int_Bu\,dx=0$。当 $d\ge3$ 时 $c=(2-d)d\ne0$，而当 $d=2$ 时 $c=1$。

至此证明了：若 $u$ 在闭单位球的某个邻域内调和且 $u(0)=0$，则 $\int_Bu\,dx=0$。将 $u(x)$ 换成 $u(x)-u(0)$，即可去掉 $u(0)=0$ 的假设，从而得到单位球上的平均值性质 (21)。

现在设 $B_r(x_0)=\{x:|x-x_0|<r\}$ 是以 $x_0$ 为中心、半径为 $r$ 的球，并考虑 $U(x)=u(x_0+rx)$。若 $u$ 在 $B_r(x_0)$ 中调和，则 $U$ 显然在单位球中调和（平移 $x\mapsto x+x_0$ 与伸缩 $x\mapsto rx$ 不改变调和性，这一点容易验证）。若 $u$ 定义在 $\Omega$ 中且 $B_r(x_0)\subset\Omega$，刚证明的结论给出 $U(0)=m(B)^{-1}\int_B U(x)\,dx$，即
$$
\begin{aligned}
u(x_0)&=\frac1{m(B)}\int_{|x|\le1}u(x_0+rx)\,dx\\
&=\frac1{r^dm(B)}\int_{|x|\le r}u(x_0+x)\,dx\\
&=\frac1{m(B_r(x_0))}\int_{B_r(x_0)}u(x)\,dx.
\end{aligned}
$$
这里用到了 Lebesgue 测度在伸缩与平移下的相对不变性。这就证明了一般情形下的 (21)。原文此处将 $u$ 误印为“supported in $\Omega$”；依上下文应为“defined in $\Omega$”。

### 反向命题

为证明定理 4.2 的反向结论，先说明平均值性质可以导出一个有用的延拓形式。固定函数 $\varphi(y)$，它在闭单位球 $\{|y|\le1\}$ 上连续且为径向函数（即 $\varphi(y)=\Phi(|y|)$），并在 $|y|>1$ 时令其为零。再假设 $\int\varphi(y)\,dy=1$。我们有下述结论。

**引理 4.6**：若 $u$ 在 $\Omega$ 中满足平均值性质 (21)，且球 $\{x:|x-x_0|<r\}$ 的闭包包含于 $\Omega$，则
$$
\tag{24}
u(x_0)=\int_{\mathbb R^d}u(x_0-ry)\varphi(y)\,dy=\int_{\mathbb R^d}u(x_0-y)\varphi_r(y)\,dy=(u*\varphi_r)(x_0),
$$
其中 $\varphi_r(y)=r^{-d}\varphi(y/r)$。

中间两个表达式相等是变量代换 $y\mapsto y/r$ 的直接结果，最右侧等式则是卷积 $u*\varphi_r$ 的定义。我们用一个简单的积分观察来证明 (24)。设 $\psi(y)$ 是定义在球 $\{|y|\le1\}$ 上的有界函数。对每个正整数 $N$，记 $B(j)=\{|y|\le j/N\}$。由于 $\varphi(y)=\Phi(|y|)$，有
$$
\tag{25}
\int\varphi(y)\psi(y)\,dy=\lim_{N\to\infty}\sum_{j=1}^N\Phi\left(\frac jN\right)\int_{B(j)\setminus B(j-1)}\psi(y)\,dy.
$$
为验证此式，将左端写成 $\sum_{j=1}^N\int_{B(j)\setminus B(j-1)}\varphi(y)\psi(y)\,dy$。令 $\epsilon_N=\sup_{1\le j\le N}\sup_{y\in B(j)\setminus B(j-1)}\left|\varphi(y)-\Phi\left(\frac jN\right)\right|$。
因为 $\varphi$ 径向且连续，$\epsilon_N\to0$；所以左端与 $\sum_{j=1}^N\Phi(j/N)\int_{B(j)\setminus B(j-1)}\psi(y)\,dy$ 的差至多为 $\epsilon_N\int_{|y|\le1}|\psi(y)|\,dy$，从而得到 (25)。

现在令 $\psi(y)=u(x_0-ry)$，并取上述 $\varphi$。由 (25)，
$$\int u(x_0-ry)\varphi(y)\,dy=\lim_{N\to\infty}\sum_{j=1}^N\Phi\left(\frac jN\right)\int_{B(j)\setminus B(j-1)}u(x_0-ry)\,dy.$$
由 $u$ 满足的平均值性质，
$$\int_{B(j)\setminus B(j-1)}u(x_0-ry)\,dy=u(x_0)\,[m(B(j))-m(B(j-1))].$$
于是上式右端等于
$$u(x_0)\lim_{N\to\infty}\sum_{j=1}^N\Phi\left(\frac jN\right)\int_{B(j)\setminus B(j-1)}dy,$$
再对 (25) 取 $\psi=1$，并利用 $\int\varphi(y)\,dy=1$，便知此式等于 $u(x_0)$。引理得证。$\square$

由此可见，每个满足平均值性质的连续函数都是自身的正则化。准确地说，只要 $x\in\Omega$ 且 $x$ 到 $\partial\Omega$ 的距离大于 $r$，就有
$$
\tag{26}
u(x)=(u*\varphi_r)(x).
$$
若进一步要求 $\varphi\in C_0^\infty(\{|y|<1\})$，由第 1 节的讨论可知 $u$ 在整个 $\Omega$ 上光滑。

现在证明这类函数调和。由 Taylor 定理，对每个 $x_0\in\Omega$，
$$
\tag{27}
u(x_0+x)-u(x_0)=\sum_{j=1}^da_jx_j+\frac12\sum_{j,k=1}^da_{jk}x_jx_k+\epsilon(x),
$$
其中当 $|x|\to0$ 时 $\epsilon(x)=O(|x|^3)$。在球 $\{|x|\le r\}$ 上，$\int x_j\,dx=0$；若 $k\ne j$，则 $\int x_jx_k\,dx=0$。这是因为先对 $x_j$ 积分时，被积函数关于 $x_j$ 为奇函数。由对称性，$\int x_j^2\,dx=\int x_k^2\,dx$；再利用 Lebesgue 测度关于伸缩的相对不变性（见第一章第三节），$\int_{|x|\le r}x_j^2\,dx=r^2\int_{|x|\le r}(x_1/r)^2\,dx=r^{d+2}\int_{|x|\le1}x_1^2\,dx=cr^{d+2}$，其中 $c>0$。现在在 $\{|x|\le r\}$ 上对 (27) 两边积分，除以 $r^d$，并使用平均值性质，得到
$$\frac c2r^2\sum_{j=1}^da_{jj}=\frac{cr^2}{2}(\Delta u)(x_0)=O\left(\frac1{r^d}\int_{|x|\le r}|\epsilon(x)|\,dx\right)=O(r^3).$$
令 $r\to0$，即得 $\Delta u(x_0)=0$。由于 $x_0$ 是 $\Omega$ 中任意一点，定理 4.2 得证。$\square$

### 定理 4.3 及其若干推论

现在证明定理 4.3。假设 $u$ 在 $\Omega$ 中弱调和。对每个 $\epsilon>0$，定义
$$\Omega_\epsilon=\{x\in\Omega:d(x,\partial\Omega)>\epsilon\}.$$
注意 $\Omega_\epsilon$ 是开集，而且对每个 $\Omega$ 中的点，只要 $\epsilon$ 足够小，该点就属于 $\Omega_\epsilon$。当 $r<\epsilon$ 时，前面考虑的正则化 $u*\varphi_r=u_r$ 在 $\Omega_\epsilon$ 上有定义，并且在那里光滑。下面验证它在 $\Omega_\epsilon$ 中弱调和。对 $\psi\in C_0^\infty(\Omega_\epsilon)$，由 Fubini 定理，
$$\begin{aligned}(u_r,\Delta\psi)&=\int_{\mathbb R^d}\left(\int_{\mathbb R^d}u(x-ry)\varphi(y)\,dy\right)(\Delta\psi)(x)\,dx\\&=\int_{\mathbb R^d}\varphi(y)\left(\int_{\mathbb R^d}u(x-ry)(\Delta\psi)(x)\,dx\right)dy.\end{aligned}$$
当 $|y|\le1$ 时，内层积分等于 $(u,\Delta\psi_r)$，其中 $\psi_r=\psi(x+ry)$，故为零。因此
$$
(u*\varphi_r,\Delta\psi)=0,
$$
即 $u*\varphi_r$ 弱调和。由于它本来就是光滑函数，所以也调和。

此外，我们断言只要 $x\in\Omega_\epsilon$ 且 $r_1+r_2<\epsilon$，就有
$$
\tag{28}
(u*\varphi_{r_1})(x)=(u*\varphi_{r_2})(x).
$$
事实上，如前面由 (26) 所证，$(u*\varphi_{r_1})*\varphi_{r_2}=u*\varphi_{r_1}$。另一方面，卷积可交换（见第二章注 6），故 $(u*\varphi_{r_1})*\varphi_{r_2}=(u*\varphi_{r_2})*\varphi_{r_1}=u*\varphi_{r_2}$，于是 (28) 得证。

现在令 $r_1\to0$，同时固定 $r_2$。由恒等逼近的性质，对几乎处处的 $x\in\Omega_\epsilon$，$u*\varphi_{r_1}(x)\to u(x)$；因此 $u(x)=u_{r_2}(x)$ 对几乎处处的 $x\in\Omega_\epsilon$ 成立。于是可在 $\Omega_\epsilon$ 的一个零测集上修改 $u$，使其在 $\Omega_\epsilon$ 中调和。由于 $\epsilon$ 可任意小，定理得证。$\square$

最后陈述上述定理的若干推论。

**推论 4.7**：每个调和函数都是无限次可微的。

**推论 4.8**：设 $\{u_n\}$ 是 $\Omega$ 中的调和函数序列，并且当 $n\to\infty$ 时，$u_n$ 在 $\Omega$ 的每个紧子集上一致收敛到函数 $u$。则 $u$ 也调和。

推论 4.7 已由 (26) 的结果推出。为证明推论 4.8，注意每个 $u_n$ 都满足平均值性质
$$u_n(x_0)=\frac1{m(B)}\int_Bu_n(x)\,dx,$$
只要 $B$ 是以 $x_0$ 为中心且 $\overline B\subset\Omega$ 的球。由一致收敛可知 $u$ 也满足该性质，故由定理 4.2，$u$ 调和。调和函数的这些性质与全纯函数的性质颇为相似；这是因为在 $d=2$ 时，调和函数与全纯函数之间存在密切联系。

<sup>10</sup>在 $\mathbb R^d$ 上，函数 $u$ 的拉普拉斯算子定义为 $\Delta u=\sum_{k=1}^d\partial^2u/\partial x_k^2$。

<sup>11</sup>关于保角映射与 Dirichlet 问题之间的密切关系，见第二册第八章第 1 节末尾。

<sup>12</sup>换言之，按第 3.1 节的记号，$u\in C^2(\Omega)$。

<sup>13</sup>注意，在一维情形中，调和函数是线性函数，因此这一理论实质上很简单。

<sup>14</sup>较常用的版本要求在（边界）球面上积分；这一主题留待下一章讨论。另见该章练习 6、7。
