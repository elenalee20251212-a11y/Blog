---
title: Real Analysis 第四章 4 闭子空间与正交投影
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 21
---

# 4 Hilbert 空间：导论

## 4 闭子空间与正交投影

Hilbert 空间 $\mathcal H$ 的一个**线性子空间** $S$（或简称子空间）是 $\mathcal H$ 的一个子集，只要 $f,g\in S$ 且 $\alpha,\beta$ 是标量，就有 $\alpha f+\beta g\in S$。换言之，$S$ 本身也是一个向量空间。例如，在 $\mathbb R^3$ 中，过原点的直线与平面分别是一维和二维子空间。

若 $\{f_n\}\subset S$ 收敛到某个 $f\in\mathcal H$ 时，$f$ 总仍属于 $S$，则称子空间 $S$ 是**闭的**。有限维 Hilbert 空间中的每个子空间都是闭的；但在一般的无限维 Hilbert 空间中，情形并非如此。例如，前面提到的 $L^2([−\pi,\pi])$ 中 Riemann 可积函数构成的子空间不是闭的；固定一组基，并取其有限线性组合所构成的子空间也不是闭的。值得注意的是，$\mathcal H$ 的每个闭子空间 $S$ 本身也是 Hilbert 空间，其内积是从 $\mathcal H$ 继承而来的内积。（关于 $S$ 的可分性，见练习 11。）

下面证明，闭子空间具有欧几里得几何中的一个重要特征。

**引理 4.1**：设 $S$ 是 $\mathcal H$ 的闭子空间，且 $f\in\mathcal H$。则：

(i) 存在唯一元素 $g_0\in S$，使它离 $f$ 最近，即
$$
\|f-g_0\|=\inf_{g\in S}\|f-g\|.
$$

(ii) 元素 $f-g_0$ 与 $S$ 垂直，即
$$
(f-g_0,g)=0,\qquad\text{对所有 }g\in S.
$$

引理中的情形可由图 1 直观表示。

![子空间中离 f 最近的元素](images/第四章-图1.png)

图 1：$S$ 中离 $f$ 最近的元素。

*证明*：若 $f\in S$，取 $g_0=f$ 即可。否则令 $d=\inf_{g\in S}\|f-g\|$。由于 $f\notin S$ 且 $S$ 闭，必有 $d>0$。取 $S$ 中数列 $\{g_n\}_{n=1}^{\infty}$，使
$$
\|f-g_n\|\longrightarrow d\qquad(n\to\infty).
$$
我们断言 $\{g_n\}$ 是 Cauchy 列，其极限就是所求的 $g_0$。事实上，只要证明 $\{g_n\}$ 有收敛子列便足够；在有限维情形这由闭球紧致立即得到。但一般而言，这种紧致性并不成立（见第 6 节），因此此处需要更细致的论证。

为证明该断言，使用平行四边形恒等式：在 Hilbert 空间 $\mathcal H$ 中，
$$
\tag{4}
\|A+B\|^2+\|A-B\|^2=2\bigl[\|A\|^2+\|B\|^2\bigr],\qquad\text{对所有 }A,B\in\mathcal H.
$$
把每个范数都用内积表示，即可简单验证此恒等式，细节留给读者。在平行四边形恒等式中取 $A=f-g_n$、$B=f-g_m$，得到
$$
\|2f-(g_n+g_m)\|^2+\|g_m-g_n\|^2=2\bigl[\|f-g_n\|^2+\|f-g_m\|^2\bigr].
$$
由于 $S$ 是子空间，$\tfrac12(g_n+g_m)\in S$，所以
$$
\|2f-(g_n+g_m)\|=2\left\|f-\tfrac12(g_n+g_m)\right\|\ge2d.
$$
因此
$$
\begin{aligned}
\|g_m-g_n\|^2
&=2\bigl[\|f-g_n\|^2+\|f-g_m\|^2\bigr]-\|2f-(g_n+g_m)\|^2\\
&\le2\bigl[\|f-g_n\|^2+\|f-g_m\|^2\bigr]-4d^2.
\end{aligned}
$$
按构造，当 $n,m\to\infty$ 时，$\|f-g_n\|\to d$ 且 $\|f-g_m\|\to d$，故上述不等式蕴含 $\{g_n\}$ 是 Cauchy 列。由 $\mathcal H$ 完备且 $S$ 闭，数列 $\{g_n\}$ 必收敛到 $S$ 中某个 $g_0$，并满足 $d=\|f-g_0\|$。

现在证明，对 $g\in S$，有 $g\perp(f-g_0)$。对任意实数 $\epsilon$（正或负），考虑 $g_0-\epsilon g$。它属于 $S$，故
$$
\|f-(g_0-\epsilon g)\|^2\ge\|f-g_0\|^2.
$$
由于 $\|f-(g_0-\epsilon g)\|^2=\|f-g_0\|^2+\epsilon^2\|g\|^2+2\epsilon\operatorname{Re}(f-g_0,g)$，我们得到
$$
\tag{5}
2\epsilon\operatorname{Re}(f-g_0,g)+\epsilon^2\|g\|^2\ge0.
$$
若 $\operatorname{Re}(f-g_0,g)<0$，取充分小的正 $\epsilon$ 会与 (5) 矛盾；若 $\operatorname{Re}(f-g_0,g)>0$，取充分小的负 $\epsilon$ 也会导致矛盾。因此 $\operatorname{Re}(f-g_0,g)=0$。再考虑扰动 $g_0-i\epsilon g$，同理可得 $\operatorname{Im}(f-g_0,g)=0$，于是 $(f-g_0,g)=0$。

最后由上述正交性证明 $g_0$ 的唯一性。设 $\widetilde g_0\in S$ 是另一个使距离最小的点。在刚才的论证中取 $g=g_0-\widetilde g_0$，则 $(f-g_0)\perp(g_0-\widetilde g_0)$，由勾股定理，
$$
\|f-\widetilde g_0\|^2=\|f-g_0\|^2+\|g_0-\widetilde g_0\|^2.
$$
由假设 $\|f-\widetilde g_0\|^2=\|f-g_0\|^2$，所以 $\|g_0-\widetilde g_0\|=0$，唯一性得证。

利用此引理，可以引入另一个体现正交性的有用概念。若 $S$ 是 Hilbert 空间 $\mathcal H$ 的子空间，定义 $S$ 的**正交补**为
$$
S^\perp=\{f\in\mathcal H:(f,g)=0\text{ 对所有 }g\in S\}.
$$
显然，$S^\perp$ 也是 $\mathcal H$ 的子空间，而且 $S\cap S^\perp=\{0\}$。事实上，若 $f\in S\cap S^\perp$，则 $f$ 与自身正交；于是 $0=(f,f)=\|f\|^2$，所以 $f=0$。此外，$S^\perp$ 本身是闭子空间。确实，若 $f_n\to f$，则由 Cauchy–Schwarz 不等式，对每个 $g$ 都有 $(f_n,g)\to(f,g)$。因此若对所有 $n$ 及 $g\in S$ 都有 $(f_n,g)=0$，则对所有 $g\in S$ 也有 $(f,g)=0$。

**命题 4.2**：若 $S$ 是 Hilbert 空间 $\mathcal H$ 的闭子空间，则
$$
\mathcal H=S\oplus S^\perp.
$$

这里的记号表示每个 $f\in\mathcal H$ 都能唯一地写作 $f=g+h$，其中 $g\in S$ 且 $h\in S^\perp$；称 $\mathcal H$ 是 $S$ 与 $S^\perp$ 的直和。这等价于说，任意 $f\in\mathcal H$ 都是两个元素之和，一个属于 $S$，另一个属于 $S^\perp$，且 $S\cap S^\perp$ 只含零元素。

命题的证明依赖前述引理给出的 $S$ 中离 $f$ 最近的元素。事实上，对任意 $f\in\mathcal H$，取引理中的 $g_0$，并写成
$$
f=g_0+(f-g_0).
$$
按构造 $g_0\in S$，由引理 $f-g_0\in S^\perp$，故 $f$ 是一个 $S$ 中元素与一个 $S^\perp$ 中元素之和。为证明分解唯一，设
$$
f=g+h=\widetilde g+\widetilde h,\qquad\text{其中 }g,\widetilde g\in S,\quad h,\widetilde h\in S^\perp.
$$
于是 $g-\widetilde g=\widetilde h-h$。左侧属于 $S$，右侧属于 $S^\perp$，而 $S\cap S^\perp=\{0\}$，故 $g-\widetilde g=0$ 且 $\widetilde h-h=0$。因此 $g=\widetilde g$、$h=\widetilde h$，唯一性得证。

由分解 $\mathcal H=S\oplus S^\perp$ 自然得到到 $S$ 上的投影。若 $f=g+h$，其中 $g\in S$、$h\in S^\perp$，则
$$
P_S(f)=g,\qquad f=g+h,\quad g\in S,\quad h\in S^\perp.
$$
映射 $P_S$ 称为到 $S$ 上的正交投影，并具有以下简单性质：

(i) $f\mapsto P_S(f)$ 是线性的；

(ii) 若 $f\in S$，则 $P_S(f)=f$；

(iii) 若 $f\in S^\perp$，则 $P_S(f)=0$；

(iv) 对所有 $f\in\mathcal H$，$\|P_S(f)\|\le\|f\|$。

性质 (i) 表示，对 $f_1,f_2\in\mathcal H$ 及标量 $\alpha,\beta$，$P_S(\alpha f_1+\beta f_2)=\alpha P_S(f_1)+\beta P_S(f_2)$。

再说明一个有用事实。设 $\{e_k\}$ 是 $\mathcal H$ 中有限或无限个标准正交向量组成的族。到其张成空间闭包上的正交投影 $P$ 由 $P(f)=\sum_k(f,e_k)e_k$ 给出。若该族是无限的，此级数在 $\mathcal H$ 的范数下收敛。

下面用 Fourier 分析中的两个例子说明。

例 1. 在 $L^2([−\pi,\pi])$ 中，回忆若 $f(\theta)\sim\sum_{n=-\infty}^{\infty}a_ne^{in\theta}$，则 Fourier 级数的部分和为
$$
S_N(f)(\theta)=\sum_{n=-N}^{N}a_ne^{in\theta}.
$$
因此，部分和算子 $S_N$ 就是到由 $\{e_{-N},\ldots,e_N\}$ 张成的闭子空间上的投影。$S_N$ 还可写成卷积
$$
S_N(f)(\theta)=\frac1{2\pi}\int_{-\pi}^{\pi}D_N(\theta-\varphi)f(\varphi)\,d\varphi,
$$
其中 $D_N(\theta)=\sin((N+1/2)\theta)/\sin(\theta/2)$ 是 Dirichlet 核。

例 2. 仍考虑 $L^2([−\pi,\pi])$，令 $S$ 为满足
$$
F(\theta)\sim\sum_{n=0}^{\infty}a_ne^{in\theta}
$$
的所有 $F\in L^2([−\pi,\pi])$ 组成的子空间。换言之，$S$ 是 Fourier 系数 $a_n$ 在 $n<0$ 时为零的平方可积函数空间。由 Fatou 定理的证明，$S$ 可与 Hardy 空间 $H^2(\mathbb D)$ 等同，因此是一个闭子空间，并且酉同构于 $\ell^2(\mathbb Z_+)$。通过这一对应，若 $P$ 表示从 $L^2([−\pi,\pi])$ 到 $S$ 的正交投影，我们也可将 $P(f)(z)$ 记作对应于 $H^2(\mathbb D)$ 的元素，即
$$
P(f)(z)=\sum_{n=0}^{\infty}a_nz^n.
$$

给定 $f\in L^2([−\pi,\pi])$，定义它的 Cauchy 积分
$$
C(f)(z)=\frac1{2\pi i}\int_\gamma\frac{f(\zeta)}{\zeta-z}\,d\zeta,
$$
其中 $\gamma$ 表示单位圆，$z$ 属于单位圆盘。则
$$
P(f)(z)=C(f)(z),\qquad z\in\mathbb D.
$$
事实上，由 Cauchy–Schwarz 不等式，$f\in L^2$ 蕴含 $f\in L^1([−\pi,\pi])$，因而可交换下面计算中的求和与积分（回忆 $|z|<1$）：
$$
\begin{aligned}
P(f)(z)&=\sum_{n=0}^{\infty}a_nz^n\\
&=\sum_{n=0}^{\infty}\left(\frac1{2\pi}\int_{-\pi}^{\pi}f(e^{i\theta})e^{-in\theta}\,d\theta\right)z^n\\
&=\frac1{2\pi}\int_{-\pi}^{\pi}f(e^{i\theta})\sum_{n=0}^{\infty}(e^{-i\theta}z)^n\,d\theta\\
&=\frac1{2\pi}\int_{-\pi}^{\pi}\frac{f(e^{i\theta})}{1-e^{-i\theta}z}\,d\theta\\
&=\frac1{2\pi i}\int_{-\pi}^{\pi}\frac{f(e^{i\theta})}{e^{i\theta}-z}ie^{i\theta}\,d\theta=C(f)(z).
\end{aligned}
$$
