---
title: Real Analysis 第五章 4.2 边值问题与 Dirichlet 原理
date: 2026-10-20T16:30:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 29
---

# 5 Hilbert 空间：若干例子

## 4.2 边值问题与 Dirichlet 原理

我们考虑的 $d$ 维 Dirichlet 边值问题表述如下：设 $\Omega$ 是 $\mathbb R^d$ 中的有界开集，给定定义在边界 $\partial\Omega$ 上的连续函数 $f$，希望找到一个函数 $u$，使其在 $\overline\Omega$ 上连续、在 $\Omega$ 中调和，并且在 $\partial\Omega$ 上满足 $u=f$。

一个重要的初步观察是：若问题的解存在，则必唯一。事实上，若 $u_1,u_2$ 是两个解，则 $u_1-u_2$ 在 $\Omega$ 中调和且在边界上为零。由最大值原理（推论 4.4），$u_1-u_2=0$，故 $u_1=u_2$。

现在转向解的存在性，并沿用前面概述的 Dirichlet 原理。考虑函数类 $C^1(\overline\Omega)$，在其上赋予内积
$$\langle u,v\rangle=\int_\Omega(\nabla u\cdot\overline{\nabla v})\,dx,$$
其中
$$\nabla u\cdot\overline{\nabla v}=\sum_{j=1}^d\frac{\partial u}{\partial x_j}\overline{\frac{\partial v}{\partial x_j}}.$$
相应的范数满足 $\|u\|^2=\langle u,u\rangle$。注意，$\|u\|=0$ 等价于 $\nabla u=0$ 于 $\Omega$ 中处处成立，也就是说 $u$ 在 $\Omega$ 的每个连通分支上为常数。因此，我们考虑 $C^1(\overline\Omega)$ 中函数对如下等价关系的等价类：相差一个在每个连通分支上为常数的函数。这样得到一个预 Hilbert 空间，内积与范数仍由上述公式给出，记作 $H_0$。

研究 $H_0$ 的完备化 $H$ 及其在边值问题中的应用时，需要以下引理。

**引理 4.9**：设 $\Omega$ 是 $\mathbb R^d$ 中的有界开集。若 $v\in C^1(\overline\Omega)$ 且 $v$ 在 $\partial\Omega$ 上为零，则
$$
\tag{29}
\int_\Omega|v(x)|^2\,dx\le c_\Omega\int_\Omega|\nabla v(x)|^2\,dx.
$$

*证明*：这个结论其实可由引理 3.3 中的考虑推出。这里我们更愿意单独证明这个较易的版本，以突出稍后还会用到的一个简单想法。应注意，这一论证给出估计 $c_\Omega\le d(\Omega)^2$，其中 $d(\Omega)$ 表示 $\Omega$ 的直径。

先作如下观察。设 $I=(a,b)\subset\mathbb R$，$f\in C^1(\overline I)$，并假设 $f$ 在 $I$ 的某个端点处为零。那么
$$
\tag{30}
\int_I|f(t)|^2\,dt\le |I|^2\int_I|f'(t)|^2\,dt,
$$
其中 $|I|$ 表示区间长度。事实上，不妨设 $f(a)=0$。则 $f(s)=\int_a^sf'(t)\,dt$，由 Cauchy–Schwarz 不等式，
$$|f(s)|^2\le|I|\int_a^s|f'(t)|^2\,dt\le|I|\int_I|f'(t)|^2\,dt.$$
对 $s\in I$ 积分便得到 (30)。

为证明 (29)，写 $x=(x_1,x')$，其中 $x_1\in\mathbb R$、$x'\in\mathbb R^{d-1}$，并在固定 $x'$ 时，对函数 $f(x_1)=v(x_1,x')$ 应用 (30)。令 $J(x')$ 为 $\Omega$ 在该方向上的截面，即
$$J(x')=\{x_1\in\mathbb R:(x_1,x')\in\Omega\}.$$
集合 $J(x')$ 可写成互不相交开区间 $I_j$ 的并。（事实上，$f(x_1)$ 在每个 $I_j$ 的两个端点处都为零。）对每个 $j$ 应用 (30)，得到
$$\int_{I_j}|v(x_1,x')|^2\,dx_1\le|I_j|^2\int_{I_j}|\nabla v(x_1,x')|^2\,dx_1.$$
由于 $|I_j|\le d(\Omega)$，对互不相交的区间求和可得
$$\int_{J(x')}|v(x_1,x')|^2\,dx_1\le d(\Omega)^2\int_{J(x')}|\nabla v(x_1,x')|^2\,dx_1.$$
再对 $x'\in\mathbb R^{d-1}$ 积分，即得 (29)。原文此处将积分变量 $x'$ 的空间写作 $\mathbb R^d$；由于 $x'$ 有 $d-1$ 个坐标，译文据上下文改为 $\mathbb R^{d-1}$。

令 $S_0$ 表示 $C^1(\overline\Omega)$ 中在边界上为零的函数所组成的线性子空间。由于 $S_0$ 中不同的函数在定义 $H_0$ 的等价关系下仍然不同（在各连通分支上为常数且在边界上为零的函数只能为零），可将 $S_0$ 视为 $H_0$ 的子空间。记它在 $H$ 中的闭包为 $S$，并令 $P_S$ 表示从 $H$ 到 $S$ 的正交投影。

有了这些准备，先在额外假设 $f$ 是某个 $F\in C^1(\overline\Omega)$ 在 $\partial\Omega$ 上的限制时，尝试求解边值问题。（如何去掉这一额外假设将在下文说明。）遵循 Dirichlet 原理，我们寻找序列 $\{u_n\}$，其中 $u_n\in C^1(\overline\Omega)$ 且 $u_n|_{\partial\Omega}=F|_{\partial\Omega}$，使 Dirichlet 积分 $\|u_n\|^2$ 收敛到最小值。也就是说，写成 $u_n=F-v_n$，其中 $v_n\in S_0$，并且 $\lim_{n\to\infty}\|u_n\|$ 使 $F$ 到 $S_0$ 的距离最小。由于 $S=\overline{S_0}$，该序列在 $H$ 中也使 $F$ 到 $S$ 的距离最小。

正交投影的初等性质（见上一章引理 4.1 的证明）告诉我们，序列 $\{v_n\}$，从而 $\{u_n\}$，都在 $H$ 的范数下收敛；前者的极限为 $P_S(F)$。现在对 $v_n-v_m$ 应用引理 4.9，可知 $\{v_n\}$ 以及 $\{u_n\}$ 在 $L^2(\Omega)$ 范数下也都是 Cauchy 序列，因而在 $L^2$ 范数下收敛。令 $u=\lim_{n\to\infty}u_n$，则
$$
\tag{31}
u=F-P_S(F).
$$
我们看到 $u$ 弱调和。事实上，对任意 $\psi\in C_0^\infty(\Omega)$，有 $\psi\in S$，由 (31) 得 $\langle u,\psi\rangle=0$。因此 $\langle u_n,\psi\rangle\to0$；另一方面，如前所见，分部积分给出
$$\langle u_n,\psi\rangle=\int_\Omega(\nabla u_n\cdot\overline{\nabla\psi})\,dx=-\int_\Omega u_n\overline{\Delta\psi}\,dx=-(u_n,\Delta\psi).$$
由此 $(u,\Delta\psi)=0$，故 $u$ 弱调和，因此可以在零测集上作修改使其成为调和函数。

这就是所设想的解，但仍有两个问题需要解决。第一，虽然 $u$ 是连续函数列 $\{u_n\}$ 的极限，且每个 $u_n$ 在边界上的取值为 $f$，却不清楚 $u$ 本身是否在 $\overline\Omega$ 上连续，以及是否满足 $u|_{\partial\Omega}=f$。第二，上述论证只适用于由某个 $C^1(\overline\Omega)$ 函数限制得到的边界函数 $f$。

第二个障碍较易克服。将下面引理用于 $\Gamma=\partial\Omega$ 即可。

**引理 4.10**：设 $\Gamma$ 是 $\mathbb R^d$ 中的紧集，$f$ 是 $\Gamma$ 上的连续函数。则存在一列 $\mathbb R^d$ 上的光滑函数 $\{F_n\}$，使得 $F_n\to f$ 在 $\Gamma$ 上一致收敛。

事实上，若第一个问题已得到解决，则利用此引理如下进行：找到函数 $U_n$，使其在 $\Omega$ 中调和、在 $\overline\Omega$ 上连续，且 $U_n|_{\partial\Omega}=F_n|_{\partial\Omega}$。由于 $\{F_n\}$ 在 $\partial\Omega$ 上一致收敛到 $f$，由最大值原理可知 $\{U_n\}$ 一致收敛到一个在 $\overline\Omega$ 上连续的函数 $u$，并且 $u|_{\partial\Omega}=f$；此外，由推论 4.8，$u$ 仍然调和。这样便得到所求解。

引理 4.10 的证明基于以下延拓原理。

**引理 4.11**：设 $f$ 是 $\mathbb R^d$ 的紧子集 $\Gamma$ 上的连续函数。则存在 $\mathbb R^d$ 上的连续函数 $G$，使得 $G|_\Gamma=f$。原文将结论中的限制写作 $G|_{\partial\Gamma}=f$，但 $f$ 定义在 $\Gamma$ 上且证明也得到 $G=f$ 于 $\Gamma$，故此处按上下文改为 $G|_\Gamma=f$。

*证明*：先观察，若 $K_0,K_1$ 是两个互不相交的紧集，则存在 $\mathbb R^d$ 上连续函数 $g$，满足 $0\le g(x)\le1$，且在 $K_0$ 上取值 $0$、在 $K_1$ 上取值 $1$。事实上，令 $d(x,K)$ 表示点 $x$ 到集合 $K$ 的距离，则
$$g(x)=\frac{d(x,K_0)}{d(x,K_0)+d(x,K_1)}$$
具有所需性质。原文在引出该公式时将距离对象误写成 $\Omega$；公式本身以及论证均表明应为 $K_0,K_1$。

不妨假设 $f$ 非负且在 $\Gamma$ 上不超过 $1$。令 $K_0=\{x\in\Gamma:2/3\le f(x)\le1\}$、$K_1=\{x\in\Gamma:0\le f(x)\le1/3\}$，则 $K_0,K_1$ 不相交。由刚才的观察，存在 $\mathbb R^d$ 上连续函数 $G_1$，满足 $0\le G_1(x)\le1/3$，并在 $K_0$ 上取值 $1/3$、在 $K_1$ 上取值 $0$。于是对所有 $x\in\Gamma$，
$$
0\le f(x)-G_1(x)\le\frac23.
$$

将 $f$ 换成 $f-G_1$，重复这一论证。第一步把 $0\le f\le1$ 缩减为 $0\le f-G_1\le2/3$，因此可找到 $\mathbb R^d$ 上的连续函数 $G_2$，使得在 $\Gamma$ 上
$$0\le f(x)-G_1(x)-G_2(x)\le(2/3)^2,$$
且在 $\mathbb R^d$ 上 $0\le G_2\le\frac13\cdot\frac23$。如此反复，可得连续函数 $G_n$，满足
$$0\le f(x)-G_1(x)-\cdots-G_N(x)\le(2/3)^N\quad\text{于 }\Gamma,$$
并且 $0\le G_N\le\frac13(2/3)^{N-1}$ 于 $\mathbb R^d$。定义
$$
G=\sum_{n=1}^{\infty}G_n,
$$
由几何级数估计，该级数一致收敛，故 $G$ 连续且在 $\Gamma$ 上等于 $f$。$\square$

现在完成引理 4.10 的证明。将引理 4.11 得到的函数 $G$ 正则化，令
$$F_\epsilon(x)=\epsilon^{-d}\int_{\mathbb R^d}G(x-y)\varphi(y/\epsilon)\,dy=\int_{\mathbb R^d}G(y)\varphi_\epsilon(x-y)\,dy,$$
其中 $\varphi_\epsilon(y)=\epsilon^{-d}\varphi(y/\epsilon)$，$\varphi$ 是支集包含于单位球的非负 $C_0^\infty$ 函数，且 $\int\varphi(y)\,dy=1$。每个 $F_\epsilon$ 都是 $C^\infty$ 函数。又有
$$F_\epsilon(x)-G(x)=\int(G(y)-G(x))\varphi_\epsilon(x-y)\,dy.$$
上式的积分限于 $|x-y|\le\epsilon$，所以若 $x\in\Gamma$，则
$$
\begin{aligned}
|F_\epsilon(x)-G(x)|&\le\sup_{|x-y|\le\epsilon}|G(x)-G(y)|\int\varphi_\epsilon(x-y)\,dy\\
&\le\sup_{|x-y|\le\epsilon}|G(x)-G(y)|.
\end{aligned}
$$
由于 $G$ 在紧集 $\Gamma$ 的邻域内一致连续，最后一项随 $\epsilon\to0$ 而趋于零。取 $\epsilon=1/n$，便得到所需函数列。$\square$

### 二维定理

现在研究前述候选解 $u$ 是否取得所要求的边界值。这里只讨论二维情形，因为高维情形中出现的问题会涉及超出本书范围的若干课题。相比之下，二维情形的证明虽稍显巧妙，但仍可运用这里介绍的 Hilbert 空间方法完成。

无论二维还是高维，若要解 Dirichlet 问题，都必须对区域 $\Omega$ 的性质作某些限制。下面采用的正则性条件并非最优<sup>15</sup>，但涵盖许多应用，且几何形式简单。固定 $\mathbb R^2$ 中的初始三角形 $T_0$：准确地说，假设 $T_0$ 是等腰三角形，两条相等的边长为 $\ell$，并在公共顶点处形成角 $\alpha$。$\ell$ 与 $\alpha$ 的具体数值并不重要，可以取得任意小，但在整个讨论中保持固定。形状由此确定后，若三角形 $T$ 与 $T_0$ 全等，即由 $T_0$ 经平移与旋转得到，则称 $T$ 为特殊三角形。$T$ 的顶点定义为其两条相等边的交点。

所假设的区域正则性称为外三角形条件：固定 $\ell$、$\alpha$ 后，对边界 $\partial\Omega$ 上每个点 $x$，存在一个顶点为 $x$、内部位于 $\Omega$ 外部的特殊三角形（见图 5）。

![图 5：初始三角形 $T_0$ 与特殊三角形 $T$](images/第五章-图5.png)

**定理 4.12**：设 $\Omega$ 是满足外三角形条件的 $\mathbb R^2$ 中有界开集。若 $f$ 是 $\partial\Omega$ 上的连续函数，则边值问题 $\Delta u=0$（要求 $u$ 在 $\overline\Omega$ 上连续且 $u|_{\partial\Omega}=f$）总有唯一解。

作几点说明。
(1) 若 $\Omega$ 的边界是多边形曲线，则满足定理条件。
(2) 更一般地，若 $\Omega$ 由有限条 Lipschitz 曲线适当围成，特别是由有限条 $C^1$ 曲线围成，也满足条件。
(3) 也有问题无解的简单例子，例如穿孔圆盘；显然该例不满足外三角形条件。
(4) 定理对 $\Omega$ 的条件并非最优：可以构造一些问题有解但上述正则性条件不成立的区域。更多细节见练习 19 与问题 4。

现在证明定理。证明基于以下命题，它可以看作引理 4.9 的强化版本。

**命题 4.13**：对任意满足外三角形条件的 $\mathbb R^2$ 中有界开集 $\Omega$，存在两个常数 $c_1<1$ 与 $c_2>1$，使得以下结论成立。设 $z\in\Omega$ 到 $\partial\Omega$ 的距离为 $\delta$。若 $v\in C^1(\overline\Omega)$ 且 $v|_{\partial\Omega}=0$，则
$$
\tag{32}
\int_{B_{c_1\delta}(z)}|v(x)|^2\,dx\le C\delta^2\int_{B_{c_2\delta}(z)\cap\Omega}|\nabla v(x)|^2\,dx.
$$
常数 $C$ 可取为仅依赖于 $\Omega$ 的直径及决定三角形 $T$ 的参数 $\ell,\alpha$。情形示意见图 6。

![图 6：命题 4.13 中的情形](images/第五章-图6.png)

说明命题如何推出定理。前面已知，只需假设 $f$ 是某个 $F\in C^1(\overline\Omega)$ 在 $\partial\Omega$ 上的限制。回忆极小化序列 $u_n=F-v_n$，其中 $v_n\in C^1(\overline\Omega)$ 且 $v_n|_{\partial\Omega}=0$。该序列在 $H$ 与 $L^2(\Omega)$ 的范数下收敛到极限 $v$，并且 $u=F-v$ 在 $\Omega$ 中调和。由于 (32) 对每个 $v_n$ 成立，对极限 $v=F-u$ 也成立，即
$$
\tag{33}
\int_{B_{c_1\delta}(z)}|(F-u)(x)|^2\,dx\le C\delta^2\int_{B_{c_2\delta}(z)\cap\Omega}|\nabla(F-u)(x)|^2\,dx.
$$

由于 $u$ 在 $\Omega$ 中连续，要证明定理，只需证明对任意固定边界点 $y\in\partial\Omega$，当 $z\in\Omega$ 且 $z\to y$ 时 $u(z)\to f(y)$。记 $\delta=\delta(z)=d(z,\partial\Omega)$，则 $\delta(z)\le|z-y|$，故 $z\to y$ 时 $\delta(z)\to0$。考虑以 $z$ 为圆心、半径 $c_1\delta(z)$ 的圆盘上的 $F$ 与 $u$ 的平均值，分别记作 $\operatorname{Av}(F)(z)$、$\operatorname{Av}(u)(z)$。由 Cauchy–Schwarz 不等式，
$$|\operatorname{Av}(F)(z)-\operatorname{Av}(u)(z)|^2\le\frac1{\pi(c_1\delta)^2}\int_{B_{c_1\delta}(z)\cap\Omega}|F-u|^2\,dx,$$
再由 (33)，其右端至多为
$$C'\int_{B_{c_2\delta}(z)\cap\Omega}|\nabla(F-u)|^2\,dx.$$
由积分的绝对连续性，最后这个积分随 $\delta\to0$ 而趋于零，因为 $m(B_{c_2\delta})\to0$。另一方面，由平均值性质，$\operatorname{Av}(u)(z)=u(z)$；由 $F$ 的连续性，
$$\operatorname{Av}(F)(z)=\frac1{m(B_{c_1\delta}(z))}\int_{B_{c_1\delta}(z)}F(x)\,dx\longrightarrow f(y),$$
因为 $F|_{\partial\Omega}=f$ 且 $z\to y$。合起来得到 $u(z)\to f(y)$。因此，只要证明命题，定理即得证。

证明命题。对到边界距离为 $\delta$ 的每个 $z\in\Omega$，当 $\delta$ 足够小时，构造矩形 $R$，使得：(1) $R$ 的边长为 $2c_1\delta$ 与 $M\delta$，其中 $c_1\le1/2$、$M\le4$；(2) $B_{c_1\delta}(z)\subset R$；(3) $R$ 中每条平行于长边且长度等于长边的线段都与 $\partial\Omega$ 相交。

取 $y\in\partial\Omega$ 使 $\delta=|z-y|$，并在 $y$ 处应用外三角形条件。于是，连接 $z$ 与 $y$ 的直线和该特殊三角形的一条边所成角 $\beta<\pi$（事实上容易看出 $\beta\le\pi-\alpha/2$）。经过适当旋转和平移，可设 $y=0$，且从 $x_2$ 轴到连接 $z$ 与原点的直线的角，与三角形边和 $x_2$ 轴的角相同。这个角可记作 $\gamma$，并可取 $\gamma>\alpha/4$（见图 7）。另有一种情形是图形关于 $x_2$ 轴反射所得的情形。

![图 7：矩形 $R$ 的位置](images/第五章-图7.png)

按照图 8 构造矩形 $R$：它的长边平行于 $x_2$ 轴，包含圆盘 $B_{c_1\delta}(z)$，并且每条平行于 $x_2$ 轴的线段都与三角形边的延长线相交。注意 $z$ 的坐标为 $(-\delta\sin\gamma,\delta\cos\gamma)$。取 $c_1<\sin\gamma$，则 $B_{c_1\delta}(z)$ 与 $z$ 位于同一个（左侧）半平面。

![图 8：圆盘 $B_{c_1\delta}(z)$ 及包含它的矩形 $R$](images/第五章-图8.png)

接着考察两点：$P_1$ 是 $x_1$ 轴与矩形较远一侧的交点；$P_2$ 是该侧的一个角点，也就是三角形外侧边的延长线与矩形较远一侧的交点。$P_1$ 的坐标为 $(-a,0)$，其中 $a=\delta c_1+\delta\sin\gamma$；$P_2$ 的坐标为 $(-a,-a\cos\gamma/\sin\gamma)$。注意 $P_2$ 到原点的距离为 $a/\sin\gamma=\delta+c_1\delta/\sin\gamma\le2\delta$，因为 $c_1<\sin\gamma$。

矩形长边由 $x_1$ 轴上方与下方两段组成。上段长度为圆盘半径加上 $z$ 的高度，即 $c_1\delta+\delta\cos\gamma\le2\delta$；下段长度为 $a/\tan\gamma=\delta\cos\gamma+\delta c_1\cos\gamma/\sin\gamma\le2\delta$，仍因为 $c_1<\sin\gamma$。因此该边长不超过 $4\delta$。

由构造可知，$R$ 中从圆盘 $B_{c_1\delta}(z)$ 出发、沿平行于 $x_2$ 轴方向向下延伸的每条线段，都与连接原点和 $P_2$ 的直线（即三角形边的延长线）相交。此外，若三角形该边长 $\ell$ 大于 $P_2$ 到原点的距离，则线段也与三角形相交。一旦发生这种相交，从 $B_{c_2\delta}(z)$ 出发的线段也必与 $\partial\Omega$ 相交，因为该三角形位于 $\Omega$ 外部。因此当 $\ell\ge2\delta$ 时，所需的相交性质成立，(1)–(3) 均得到验证。（稍后去掉 $\delta\le\ell/2$ 的限制。）

现在对 $R$ 中每条平行于 $x_2$ 轴的线段积分，其中包括从圆盘 $B_{c_1\delta}(z)$ 起始、向下延伸直到遇到 $\partial\Omega$ 的部分，记该线段为 $I(x_1)$。由 (30)，
$$\int_{I(x_1)}|v(x_1,x_2)|^2\,dx_2\le(M\delta)^2\int_{I(x_1)}\left|\frac{\partial v}{\partial x_2}(x_1,x_2)\right|^2\,dx_2.$$
再对 $x_1$ 积分，得到
$$\int_{R\cap\Omega}|v(x)|^2\,dx\le M^2\delta^2\int_{R\cap\Omega}|\nabla v(x)|^2\,dx.$$
然而 $B_{c_1\delta}(z)\subset R$，且当 $c_2\ge2$ 时 $R\subset B_{c_2\delta}(z)$，所以在 $\delta\le\ell/2$ 时即得所需不等式 (32)。当 $\delta>\ell/2$ 时，只需使用粗略估计 (29)（并将 $c_2$ 取足够大，使相应大球包含 $\Omega$），命题得证。定理 4.12 的证明也随之完成。$\square$

<sup>15</sup> 最优条件涉及集合容量的概念。