---
title: Real Analysis 第五章 3 常系数偏微分方程
date: 2026-10-20T16:55:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 27
---

# 5 Hilbert 空间：若干例子

## 3 常系数偏微分方程

现在研究线性偏微分方程
$$
\tag{13}
L(u)=f,
$$
其中算子 $L$ 具有形式
$$L=\sum_{|\alpha|\le n}a_\alpha\left(\frac\partial{\partial x}\right)^\alpha,$$
且 $a_\alpha\in\mathbb C$ 为常数。

在波动方程、热方程和 Laplace 方程等经典例子的研究中，已经可以看到 Fourier 变换发挥着重要作用<sup>4</sup>。对一般的 $L$，下述简单观察进一步说明了这一关键作用。例如，若尝试寻找 $u,f\in\mathcal S$ 使方程成立，则这等价于代数方程
$$P(\xi)\widehat u(\xi)=\widehat f(\xi),$$
其中 $P(\xi)$ 是 $L$ 的特征多项式，定义为
$$P(\xi)=\sum_{|\alpha|\le n}a_\alpha(2\pi i\xi)^\alpha.$$
原文此处将特征多项式说成属于 $f$；依算子定义及紧接着给出的公式，应为 $L$ 的特征多项式。其原因是 Fourier 变换满足
$$\widehat{\left(\frac{\partial^\alpha f}{\partial x^\alpha}\right)}(\xi)=(2\pi i\xi)^\alpha\widehat f(\xi).$$
因此，若解 $u$ 存在于空间 $\mathcal S$ 中，它便由
$$\widehat u(\xi)=\frac{\widehat f(\xi)}{P(\xi)}$$
唯一确定。

在更一般的背景下，情形并不如此简单：除了需要定义方程 (13) 之外，Fourier 变换也不能直接应用；此外，我们将证明存在的解（但它们并不唯一！）必须在更广义的意义下理解。

### 3.1 弱解

读者或许已经猜到，研究范围不能只限于通常意义下 $L(u)$ 有定义的函数，而需要一个更广泛的概念，即引入“弱解”这一概念。为说明这一概念，先取 $\mathbb R^d$ 中给定的开集 $\Omega$，并考虑空间 $C_0^\infty(\Omega)$，它由无限次可微函数<sup>5</sup>组成，且这些函数的支集是 $\Omega$ 的紧子集<sup>6</sup>。我们有下述事实。

**引理 3.1**：空间 $C_0^\infty(\Omega)$ 在范数 $\|\cdot\|_{L^2(\Omega)}$ 下于 $L^2(\Omega)$ 中稠密。

证明基本上重复引理 1.2 的论证。需谨慎地将该处 $g_M$ 的定义修改为：若 $|x|\le M$、$d(x,\Omega^c)\ge1/M$ 且 $|f(x)|\le M$，则 $g_M(x)=f(x)$；否则 $g_M(x)=0$。此外，对 $g_M$ 作正则化时，取 $g_M*\varphi_\delta$，其中 $\delta<1/(2M)$。这样，$g_M*\varphi_\delta$ 的支集仍是紧集，且到 $\Omega^c$ 的距离至少为 $1/(2M)$。

接下来考虑 $L$ 的伴随算子
$$L^*=\sum_{|\alpha|\le n}(-1)^{|\alpha|}\overline{a_\alpha}\left(\frac\partial{\partial x}\right)^\alpha.$$
称 $L^*$ 为 $L$ 的伴随，是因为类似于上一章第 5.2 节有界线性变换的伴随定义，只要 $\varphi,\psi\in C_0^\infty(\Omega)$，就有
$$
\tag{14}
(L\varphi,\psi)=(\varphi,L^*\psi),\qquad \varphi,\psi\in C_0^\infty(\Omega),
$$
其中 $(\cdot,\cdot)$ 表示 $L^2(\Omega)$ 上的内积（即通常 $L^2(\mathbb R^d)$ 内积在该空间上的限制）。恒等式 (14) 由反复分部积分得到。先考虑特例 $L=\partial/\partial x_j$，此时 $L^*=-\partial/\partial x_j$。由 Fubini 定理，先对 $x_j$ 变量积分，此时 (14) 化为熟知的一维公式
$$\int_{-\infty}^{\infty}\left(\frac{d\varphi}{dx}\right)\overline\psi\,dx=-\int_{-\infty}^{\infty}\varphi\,\overline{\left(\frac{d\psi}{dx}\right)}\,dx,$$
其中积分后的边界项因 $\psi$（或 $\varphi$）的支集条件而消失。一旦已对 $L=\partial/\partial x_j$、$1\le j\le d$ 建立 (14)，再迭代即可得到 $L=(\partial/\partial x)^\alpha$ 的情形，故由线性性对一般的 $L$ 也成立。原文此处将坐标指标范围印为 $1\le j\le n$；坐标数为 $d$，此处依上下文订正为 $d$。

这里暂且岔开，考虑除 $C_0^\infty(\Omega)$ 外，稍后还会用到的其他一些 $\Omega$ 上的可微函数空间。空间 $C^n(\Omega)$ 由所有在 $\Omega$ 上具有连续至 $n$ 阶偏导数的函数 $f$ 组成。空间 $C^n(\overline\Omega)$ 则由定义在 $\overline\Omega$ 上、可延拓为 $\mathbb R^d$ 上某个 $C^n(\mathbb R^d)$ 函数的函数组成。因此，对每个正整数 $n$，有包含关系
$$C_0^\infty(\Omega)\subset C^n(\overline\Omega)\subset C^n(\Omega).$$

回到偏微分算子 $L$。容易注意到，只要假设 $u\in C^n(\Omega)$（但不要求它有紧支集），并仍假设 $\psi\in C_0^\infty(\Omega)$，则公式
$$ (Lu,\psi)=(u,L^*\psi) $$
依然成立，证明相同。特别地，若在通常意义（有时称为“强”意义）下有 $L(u)=f$，则为定义 $Lu$ 中出现的偏导数，须假设 $u\in C^n(\Omega)$；此时对所有 $\psi\in C_0^\infty(\Omega)$，也有
$$
\tag{15}
(f,\psi)=(u,L^*\psi),\qquad\text{对所有 }\psi\in C_0^\infty(\Omega).
$$
由此得到下列重要定义：若 $f\in L^2(\Omega)$，则称 $u\in L^2(\Omega)$ 是方程 $Lu=f$ 在 $\Omega$ 中的弱解，当且仅当 (15) 成立。显然，通常意义下的解总是弱解。

在初等情形中已出现过并非通常解的弱解，例如一维波动方程的研究。此时 $L(u)=\partial^2u/\partial x^2-\partial^2u/\partial t^2$，所处空间为 $\mathbb R^2=\{(x_1,x_2):x_1=x,\ x_2=t\}$。例如考虑“拨弦”情形<sup>7</sup>。我们要在边界条件 $u(x,0)=f(x)$、$(\partial u/\partial t)(x,0)=0$（$0\le x\le\pi$）下求解 $L(u)=0$，其中 $f$ 的图像为分段线性函数，见图 2。

![第 5 章图 2：拨弦的初始位置](images/第五章-图2.png)

将 $f$ 作奇延拓到 $[-\pi,\pi]$，再以周期 $2\pi$ 延拓到整个 $\mathbb R$，则解由 d’Alembert 公式给出：
$$u(x,t)=\frac{f(x+t)+f(x-t)}2.$$
在此情形中，$u$ 不是二次连续可微函数，因而不是通常意义下的解；但它仍是弱解。为此，用一列 $C^\infty$ 函数 $f_n$ 逼近 $f$，使 $f_n\to f$ 在 $\mathbb R$ 的每个紧子集上一致成立<sup>8</sup>。定义 $u_n(x,t)=[f_n(x+t)+f_n(x-t)]/2$，可直接验证 $L(u_n)=0$，从而对所有 $\psi\in C_0^\infty(\mathbb R^2)$ 有 $(u_n,L^*\psi)=0$。于是由一致收敛得到 $(u,L^*\psi)=0$，这正是所需结论。

另一个说明弱解性质的例子来自算子 $L=d/dx$，定义在 $\mathbb R$ 上。设 $\Omega=(0,1)$，且 $u,f\in L^2(\Omega)$。则 $Lu=f$ 在弱意义下成立，当且仅当存在 $[0,1]$ 上的绝对连续函数 $F$，使得 $F(x)=u(x)$ 且 $F'(x)=f(x)$ 几乎处处。更多内容见练习 14。

### 3.2 主定理与关键估计

现在转向保证偏微分方程解存在的一般定理。

**定理 3.2**：设 $\Omega$ 是 $\mathbb R^d$ 中的有界开集。给定一个常系数线性偏微分算子 $L$，存在 $L^2(\Omega)$ 上的有界线性算子 $K$，使得只要 $f\in L^2(\Omega)$，就有
$$L(Kf)=f\qquad\text{在弱意义下}.$$
换言之，$u=K(f)$ 是方程 $L(u)=f$ 的弱解。

证明的核心是下一个不等式；不过其证明（用到 Fourier 变换）推迟到下文再证。

**引理 3.3**：存在常数 $c$，使得
$$\|\psi\|_{L^2(\Omega)}\le c\|L^*\psi\|_{L^2(\Omega)},\qquad \psi\in C_0^\infty(\Omega).$$

这个引理的用处如下。若 $L$ 是有限维线性变换，则 $L$ 可解（即满射）显然等价于其伴随 $L^*$ 是单射。此处的引理实质上用一个分析估计取代了这一有限维推理在无限维情形下的对应论证。

先假设引理中的不等式成立，证明定理。考虑预 Hilbert 空间 $\mathcal H_0=C_0^\infty(\Omega)$，赋予内积与范数
$$\langle\varphi,\psi\rangle=(L^*\varphi,L^*\psi),\qquad \|\psi\|_0^2=\|L^*\psi\|_{L^2(\Omega)}^2.$$
根据第四章第 2.3 节的结果，令 $\mathcal H$ 为 $\mathcal H_0$ 的完备化。由引理 3.3，$\|\cdot\|_0$ 范数下的 Cauchy 数列同时也是 $L^2(\Omega)$ 范数下的 Cauchy 数列；因此可将 $\mathcal H$ 认作 $L^2(\Omega)$ 的子空间。最初作为从 $\mathcal H_0$ 到 $L^2(\Omega)$ 的有界算子定义的 $L^*$，也延拓为从 $\mathcal H$ 到 $L^2(\Omega)$ 的有界算子 $L^*$（由引理 1.3）。

固定 $f\in L^2(\Omega)$，考虑线性映射 $\ell_0:C_0^\infty(\Omega)\to\mathbb C$，定义为
$$\ell_0(\psi)=(\psi,f),\qquad \psi\in C_0^\infty(\Omega).$$
由 Cauchy–Schwarz 不等式及再次应用引理 3.3，
$$
\begin{aligned}
|\ell_0(\psi)|&=|(\psi,f)|\le\|\psi\|_{L^2(\Omega)}\|f\|_{L^2(\Omega)}\\
&\le c\|L^*\psi\|_{L^2(\Omega)}\|f\|_{L^2(\Omega)}\\
&\le c'\|\psi\|_0,
\end{aligned}
$$
其中 $c'=c\|f\|_{L^2(\Omega)}$。因此 $\ell_0$ 在预 Hilbert 空间 $\mathcal H_0$ 上有界，故延拓为 $\mathcal H$ 上的有界线性泛函 $\ell$（见第四章第 5.1 节）；上述不等式还表明 $\|\ell\|\le c\|f\|_{L^2(\Omega)}$。将 Riesz 表示定理应用于 Hilbert 空间 $\mathcal H$ 上的 $\ell$（第四章定理 5.3），存在 $U\in\mathcal H$，使得
$$\ell(\psi)=\langle\psi,U\rangle=(L^*\psi,L^*U),\qquad \psi\in C_0^\infty(\Omega).$$
这里 $\langle\cdot,\cdot\rangle$ 表示 $\mathcal H$ 上初始内积的延拓，$L^*$ 也表示最初在 $\mathcal H_0$ 上定义的 $L^*$ 的延拓。

令 $u=L^*U$，则 $u\in L^2(\Omega)$，并且
$$\ell(\psi)=(\psi,f)=(L^*\psi,u),\qquad \psi\in C_0^\infty(\Omega).$$
因此
$$ (f,\psi)=(u,L^*\psi)\qquad\text{对所有 }\psi\in C_0^\infty(\Omega),$$
故按定义，$u$ 是方程 $Lu=f$ 在 $\Omega$ 中的弱解。原文此处两次将测试函数空间写成 $C_0^\infty(\mathbb R^d)$；由此前 $\ell_0$ 的定义及弱解定义，应为 $C_0^\infty(\Omega)$，译文据此订正。

令 $Kf=u$。一旦给定 $f$，上述步骤唯一确定 $Kf$。由于 $\|U\|_0=\|\ell\|\le c\|f\|_{L^2(\Omega)}$，有
$$
\begin{aligned}
\|Kf\|_{L^2(\Omega)}&=\|u\|_{L^2(\Omega)}=\|L^*U\|_{L^2(\Omega)}\\
&=\|U\|_0\le c\|f\|_{L^2(\Omega)},
\end{aligned}
$$
因此 $K:L^2(\Omega)\to L^2(\Omega)$ 有界。

**主估计的证明**

为完成定理的证明，仍须证明引理 3.3 中的估计，即
$$\|\psi\|_{L^2(\Omega)}\le c\|L^*\psi\|_{L^2(\Omega)},\qquad \psi\in C_0^\infty(\Omega).$$
下面的推理依赖一个重要事实：若 $f$ 在 $\mathbb R$ 上具有紧支集，则最初对 $\xi\in\mathbb R$ 定义的 $\widehat f(\xi)$ 可延拓为整函数，变量为 $\zeta=\xi+i\eta\in\mathbb C$。这将问题化为关于全纯函数与多项式的不等式。

**引理 3.4**：设 $P(z)=z^m+\cdots+a_1z+a_0$ 是首项系数为 $1$、次数为 $m$ 的多项式。若 $F$ 是 $\mathbb C$ 上的全纯函数，则
$$|F(0)|^2\le\frac1{2\pi}\int_0^{2\pi}|P(e^{i\theta})F(e^{i\theta})|^2\,d\theta.$$

*证明*：该引理可由 $P=1$ 的特例推出：
$$
\tag{16}
|F(0)|^2\le\frac1{2\pi}\int_0^{2\pi}|F(e^{i\theta})|^2\,d\theta.
$$
（原文式 (16) 的积分号重复印作两个；由恒等式 (8) 和随后的推导可知，此处应只有一个积分号。）
由第二节中 $\zeta=0,r=1$ 时的平均值恒等式 (8) 和 Cauchy–Schwarz 不等式，即得此断言。利用这一点，将 $P$ 因式分解：
$$P(z)=\prod_{|\alpha|\ge1}(z-\alpha)\prod_{|\beta|<1}(z-\beta)=P_1(z)P_2(z),$$
其中每个乘积都是有限乘积，分别遍历 $P$ 的模长至少为 $1$、以及小于 $1$ 的根（按重数计）。注意 $|P_1(0)|=\prod_{|\alpha|\ge1}|\alpha|\ge1$。对 $P_2$，写作
$$z-\beta=-(1-\overline\beta z)\psi_\beta(z),\qquad \psi_\beta(z)=\frac{\beta-z}{1-\overline\beta z}.$$
这些 $\psi_\beta$ 称为 Blaschke 因子；它们在包含闭单位圆盘的某个区域内全纯，且 $|\psi_\beta(e^{i\theta})|=1$（另见第二册第八章）。令 $\widetilde P_2=\prod_{|\beta|<1}(1-\overline\beta z)$，$\widetilde P=P_1\widetilde P_2$。于是 $|\widetilde P(0)|\ge1$，且对每个 $\theta$ 都有 $|\widetilde P(e^{i\theta})|=|P(e^{i\theta})|$。现将 (16) 应用于函数 $\widetilde PF$，得到
$$
\begin{aligned}
|F(0)|^2&\le|\widetilde P(0)F(0)|^2\\
&\le\frac1{2\pi}\int_0^{2\pi}|\widetilde P(e^{i\theta})F(e^{i\theta})|^2\,d\theta\\
&=\frac1{2\pi}\int_0^{2\pi}|P(e^{i\theta})F(e^{i\theta})|^2\,d\theta,
\end{aligned}
$$
所需结论得证。

现在在一维特例 $\Omega\subset\mathbb R$ 中证明对所有 $\psi\in C_0^\infty(\Omega)$ 成立的不等式 $\|\psi\|\le c\|L^*\psi\|$。设 $f$ 是支集在区间 $[-M,M]$ 上的 $L^2$ 函数，则当 $\xi\in\mathbb R$ 时
$$\widehat f(\xi)=\int_{-M}^{M}f(x)e^{-2\pi ix\xi}\,dx.$$
事实上，将 $\xi$ 换为 $\zeta=\xi+i\eta\in\mathbb C$ 后，上述积分仍收敛，并将 $\widehat f$ 延拓为整个复平面上的全纯函数。对固定的 $\eta$ 应用 Plancherel 公式，得到
$$\int_{-\infty}^{\infty}|\widehat f(\xi+i\eta)|^2\,d\xi\le e^{4\pi M|\eta|}\int_{-\infty}^{\infty}|f(x)|^2\,dx.$$

将此观察用于以下情形。不妨将 $L$ 乘以适当常数，使得
$$L^*=\sum_{0\le k\le n}(-1)^k\overline{a_k}\left(\frac\partial{\partial x}\right)^k,\qquad a_n=(2\pi i)^{-n}.$$
令 $Q(\xi)=\sum_{0\le k\le n}(-1)^k\overline{a_k}(2\pi i\xi)^k$ 为其特征多项式，则
$$\widehat{L^*\psi}(\xi)=Q(\xi)\widehat\psi(\xi),\qquad \psi\in C_0^\infty(\mathbb R).$$
若 $M$ 取充分大，使 $\Omega\subset[-M,M]$，则由前述观察得到
$$
\tag{17}
\int_{-\infty}^{\infty}|Q(\xi+i\eta)\widehat\psi(\xi+i\eta)|^2\,d\xi\le e^{4\pi M|\eta|}\int_{-\infty}^{\infty}|L^*\psi(x)|^2\,dx.
$$
取 $\eta=\sin\theta$ 并平移 $\cos\theta$，得到
$$
\int_{-\infty}^{\infty}|Q(\xi+\cos\theta+i\sin\theta)\widehat\psi(\xi+\cos\theta+i\sin\theta)|^2\,d\xi\le e^{4\pi M}\int_{-\infty}^{\infty}|L^*\psi(x)|^2\,dx.
$$
原文此处将实参数 $\eta$ 印为 $i\sin\theta$；由 (17) 及随后出现的 $\xi+\cos\theta+i\sin\theta$ 可知，应为 $\eta=\sin\theta$，译文据此订正。

将引理 3.4 应用于 $F(z)=\widehat\psi(\xi+z)$，并以 $Q(\xi+z)$ 代替 $P(z)$，得到
$$|\widehat\psi(\xi)|^2\le\frac1{2\pi}\int_0^{2\pi}|Q(\xi+\cos\theta+i\sin\theta)\widehat\psi(\xi+\cos\theta+i\sin\theta)|^2\,d\theta.$$
现在对 $\xi\in\mathbb R$ 积分，在右侧交换 $\xi$ 与 $\theta$ 积分次序；再利用平移不变性，将关于 $\xi$ 的积分变量替换为 $\xi+\cos\theta$。结合 (17)，得到
$$
\begin{aligned}
\|\widehat\psi\|_{L^2(\mathbb R)}^2&\le\frac1{2\pi}\int_0^{2\pi}\int_{\mathbb R}|Q(\xi+i\sin\theta)\widehat\psi(\xi+i\sin\theta)|^2\,d\xi\,d\theta\\
&\le e^{4\pi M}\int_{\mathbb R}|L^*\psi(x)|^2\,dx,
\end{aligned}
$$
这由 Plancherel 恒等式证明了一维情形下的主引理。

高维情形是上述论证的推广。令
$$Q(\xi)=\sum_{|\alpha|\le n}(-1)^{|\alpha|}\overline{a_\alpha}(2\pi i\xi)^\alpha$$
为 $L^*$ 的特征多项式。可以选择一组新的正交坐标轴（坐标记为 $(\xi_1,\ldots,\xi_d)$），使得若 $\xi=(\xi_1,\xi')$ 且 $\xi'=(\xi_2,\ldots,\xi_d)$，则在乘以适当常数后，
$$
\tag{18}
Q(\xi)=(2\pi i)^{-n}\xi_1^n+\sum_{j=0}^{n-1}\xi_1^j q_j(\xi'),
$$
其中 $q_j(\xi')$ 是次数不超过 $n-j$ 的多项式。为说明这样的坐标选择可行，将 $Q$ 写成 $Q=Q_n+Q'$，其中 $Q_n$ 是 $n$ 次齐次多项式，$Q'$ 的次数小于 $n$。由于可假设 $Q_n\ne0$，在乘以适当常数之后，存在单位向量 $\gamma$ 使 $Q_n(\gamma)=(2\pi i)^{-n}$。若 $\xi=\gamma r$、$r\in\mathbb R$，则 $Q_n(\xi)=(2\pi i)^{-n}r^n$。于是令 $\xi_1$ 轴沿 $\gamma$ 方向，其余坐标轴两两正交，即可得到形式 (18)。

像前面一样，得到对每个 $(\xi_1,\xi')\in\mathbb R^d$，
$$|\widehat\psi(\xi_1,\xi')|^2\le\frac1{2\pi}\int_0^{2\pi}|Q(\xi_1+e^{i\theta},\xi')\widehat\psi(\xi_1+e^{i\theta},\xi')|^2\,d\theta.$$
对其积分<sup>9</sup>，有
$$\|\widehat\psi\|_{L^2(\mathbb R^d)}^2\le\frac1{2\pi}\int_0^{2\pi}\int_{\mathbb R^d}|Q(\xi_1+i\sin\theta,\xi')\widehat\psi(\xi_1+i\sin\theta,\xi')|^2\,d\xi\,d\theta.$$
若有界集 $\Omega$ 在 $x_1$ 轴上的投影包含于 $[-M,M]$，则如前所述，右端至多为
$$e^{4\pi M}\int_{\mathbb R^d}|L^*\psi(x)|^2\,dx,$$
从而完成引理 3.3 及定理 3.2 的证明。

<sup>4</sup>例如参见第一册第五、六章。

<sup>5</sup>无限次可微函数也称为 $C^\infty$ 函数或光滑函数。

<sup>6</sup>这表示，按第二章第 1 节的定义，$f$ 的支集的闭包是紧集且包含于 $\Omega$。

<sup>7</sup>见第一册第一章。

<sup>8</sup>例如可取 $f_n=f*\varphi_{1/n}$，其中 $\{\varphi_\epsilon\}$ 是如引理 1.2 证明中所用的恒等逼近。

<sup>9</sup>注意，由 Lebesgue 测度的旋转不变性（见第二章问题 4 和第三章练习 26），关于 $\xi$ 的积分也可以在新的坐标系中进行。

