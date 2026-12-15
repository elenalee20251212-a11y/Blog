---
title: Real Analysis 第五章 2 上半平面的 Hardy 空间
date: 2026-10-20T16:35:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 26
---

# 5 Hilbert 空间：若干例子

## 2 上半平面的 Hardy 空间

我们将把 Fourier 变换的 $L^2$ 理论应用于上半平面内的全纯函数。这使我们需要考虑上一章讨论的 Hardy 空间与 Fatou 定理的相应版本<sup>2</sup>。这也顺便回答下列自然问题：哪些 $f\in L^2(\mathbb R)$ 的 Fourier 变换支集包含在半轴 $(0,\infty)$ 内？

令 $\mathbb R^2_+=\{z=x+iy:x\in\mathbb R,\ y>0\}$ 表示上半平面。定义 Hardy 空间 $H^2(\mathbb R^2_+)$ 为所有在 $\mathbb R^2_+$ 内全纯且满足
$$
\tag{5}
\sup_{y>0}\int_{\mathbb R}|F(x+iy)|^2\,dx<\infty
$$
的函数 $F$ 所成的空间。相应范数 $\|F\|_{H^2(\mathbb R^2_+)}$ 定义为 (5) 中数量的平方根。

先描述 $H^2(\mathbb R^2_+)$ 中一个（典型的）函数 $F$。取 $\widehat F_0\in L^2(0,\infty)$，并令
$$
\tag{6}
F(x+iy)=\int_0^\infty\widehat F_0(\xi)e^{2\pi i\xi z}\,d\xi,\qquad z=x+iy,\ y>0.
$$
（下面会说明选用记号 $\widehat F_0$ 的原因。）断言对任意 $\delta>0$，只要 $y\ge\delta$，积分 (6) 就绝对且一致收敛。事实上，$|\widehat F_0(\xi)e^{2\pi i\xi z}|=|\widehat F_0(\xi)|e^{-2\pi\xi y}$，所以由 Cauchy–Schwarz 不等式，
$$
\int_0^\infty|\widehat F_0(\xi)e^{2\pi i\xi z}|\,d\xi\le\left(\int_0^\infty|\widehat F_0(\xi)|^2\,d\xi\right)^{1/2}\left(\int_0^\infty e^{-4\pi\xi\delta}\,d\xi\right)^{1/2}.
$$
由此得到所述收敛性。由一致收敛可知 $F(z)$ 在上半平面内全纯。此外，根据 Plancherel 定理，
$$
\begin{aligned}
\int_{\mathbb R}|F(x+iy)|^2\,dx&=\int_0^\infty|\widehat F_0(\xi)|^2e^{-4\pi\xi y}\,d\xi\\
&\le\|\widehat F_0\|_{L^2(0,\infty)}^2.
\end{aligned}
$$
事实上，由单调收敛定理，
$$\sup_{y>0}\int_{\mathbb R}|F(x+iy)|^2\,dx=\|\widehat F_0\|_{L^2(0,\infty)}^2.$$
特别地，$F\in H^2(\mathbb R^2_+)$。接下来要证明的主要结果是其逆命题：空间 $H^2(\mathbb R^2_+)$ 的每个元素都具有形式 (6)。

**定理 2.1**：$H^2(\mathbb R^2_+)$ 的元素恰好是由 (6) 给出的函数，其中 $\widehat F_0\in L^2(0,\infty)$。此外，
$$\|F\|_{H^2(\mathbb R^2_+)}=\|\widehat F_0\|_{L^2(0,\infty)}.$$
由此也可知，$H^2(\mathbb R^2_+)$ 是 Hilbert 空间，并且通过对应关系 (6) 与 $L^2(0,\infty)$ 同构。

证明中的关键是下述事实。对任意固定的正数 $y$，令 $\widehat F_y(\xi)$ 表示函数 $F(x+iy)$（$x\in\mathbb R$）的 Fourier 变换。那么对任意 $y_1,y_2>0$，几乎处处的 $\xi$ 满足
$$
\tag{7}
\widehat F_{y_1}(\xi)e^{2\pi y_1\xi}=\widehat F_{y_2}(\xi)e^{2\pi y_2\xi}.
$$
为证明这一断言，先给出一个有用的技术观察。

**引理 2.2**：若 $F\in H^2(\mathbb R^2_+)$，则 $F$ 在任意子半平面 $\{z=x+iy:y\ge\delta\}$（$\delta>0$）上有界。

*证明*：利用全纯函数的平均值性质。该性质有两种等价表述。第一种是圆周平均值公式：若 $0<r\le\delta$，则
$$
\tag{8}
F(\zeta)=\frac1{2\pi}\int_0^{2\pi}F(\zeta+re^{i\theta})\,d\theta.
$$
（注意，若 $\zeta$ 位于上半平面且 $\operatorname{Im}(\zeta)>\delta$，以 $\zeta$ 为中心、半径 $r$ 的圆盘包含于 $\mathbb R^2_+$。）另一种表述是对 $r$ 积分得到的圆盘平均值性质：
$$
\tag{9}
F(\zeta)=\frac1{\pi\delta^2}\int_{|z|<\delta}F(\zeta+z)\,dx\,dy,\qquad z=x+iy.
$$
这些结论对 $\mathbb R^2$ 上的调和函数也成立（全纯函数情形见第二册第三章推论 7.2，调和函数情形见第一册第五章引理 2.8）；本章稍后还将证明 (9) 在 $\mathbb R^d$ 上的推广。

由 (9) 及 Cauchy–Schwarz 不等式，
$$|F(\zeta)|^2\le\frac1{\pi\delta^2}\int_{|z|<\delta}|F(\zeta+z)|^2\,dx\,dy.$$
写 $z=x+iy$、$\zeta=\xi+i\eta$，其中 $\eta>\delta$。以 $\zeta$ 为圆心、半径为 $\delta$ 的圆盘 $B_\delta(\zeta)$ 包含于条带 $\{z+\zeta:z=x+iy,\ -\delta<y<\delta\}$，而此条带又包含于上半平面，见图 1。

![第 5 章图 1：包含在条带中的圆盘](images/第五章-图1.png)

因此有估计
$$
\begin{aligned}
\int_{|z|<\delta}|F(\zeta+z)|^2\,dx\,dy&\le\int_{|y|<\delta}\int_{\mathbb R}|F(\zeta+x+iy)|^2\,dx\,dy\\
&\le2\delta\sup_{-\delta<y<\delta}\int_{\mathbb R}|F(x+i(\eta+y))|^2\,dx.
\end{aligned}
$$
回忆 $\eta>\delta$，最后一个表达式至多为
$$2\delta\sup_{y>0}\int_{\mathbb R}|F(x+iy)|^2\,dx=2\delta\|F\|_{H^2(\mathbb R^2_+)}^2.$$
综上，在半平面 $\operatorname{Im}(\zeta)>\delta$ 内，
$$|F(\zeta)|^2\le\frac2{\pi\delta}\|F\|_{H^2(\mathbb R^2_+)}^2,$$
引理得证。（原文此处印作 $\operatorname{Im}(\zeta)>0$，但上面的估计只对 $\operatorname{Im}(\zeta)>\delta$ 直接成立，与引理的任意子半平面结论相符。）

现在来证明恒等式 (7)。从 $F\in H^2(\mathbb R^2_+)$ 出发，将它替换为函数
$$F^\epsilon(z)=F(z)\frac1{(1-i\epsilon z)^2},\qquad\epsilon>0.$$
注意当 $\operatorname{Im}(z)>0$ 时 $|F^\epsilon(z)|\le|F(z)|$，且对每个这样的 $z$，当 $\epsilon\to0$ 时 $F^\epsilon(z)\to F(z)$。这说明对每个 $y>0$，$F^\epsilon(x+iy)\to F(x+iy)$ 在 $L^2$ 范数下成立。此外，对某个 $\delta>0$，引理保证每个 $F^\epsilon$ 都满足衰减估计
$$F^\epsilon(z)=O\left(\frac1{1+x^2}\right),\qquad\operatorname{Im}(z)>\delta.$$

先断言将 $F$ 替换为 $F^\epsilon$ 后 (7) 仍成立。这是对下述函数应用围道积分的直接结果：
$$
G(z)=F^\epsilon(z)e^{-2\pi iz\xi}.
$$
具体地，在顶点为 $-R+iy_1,R+iy_1,R+iy_2,-R+iy_2$ 的矩形上对 $G$ 积分，并令 $R\to\infty$。由于在这个矩形内 $G(z)=O(1/(1+x^2))$，可得
$$\int_{L_1}G(z)\,dz=\int_{L_2}G(z)\,dz,$$
其中 $L_j=\{x+iy_j:x\in\mathbb R\}$，$j=1,2$。又
$$
\begin{aligned}
\int_{L_j}G(z)\,dz&=\int_{\mathbb R}F^\epsilon(x+iy_j)e^{-2\pi i(x+iy_j)\xi}\,dx\\
&=\widehat F^\epsilon_{y_j}(\xi)e^{2\pi y_j\xi}.
\end{aligned}
$$
因此 $\widehat F^\epsilon_{y_1}(\xi)e^{2\pi y_1\xi}=\widehat F^\epsilon_{y_2}(\xi)e^{2\pi y_2\xi}$。由于 $\epsilon\to0$ 时 $F^\epsilon(x+iy_j)\to F(x+iy_j)$ 在 $L^2$ 范数下成立，令 $\epsilon\to0$ 即得到 (7)。

刚证得的恒等式表明 $\widehat F_y(\xi)e^{2\pi y\xi}$ 与 $y>0$ 无关，故存在函数 $\widehat F_0(\xi)$，使得 $\widehat F_y(\xi)e^{2\pi\xi y}=\widehat F_0(\xi)$。于是
$$
\widehat F_y(\xi)=\widehat F_0(\xi)e^{-2\pi\xi y},\qquad y>0.
$$
由 Plancherel 恒等式，
$$\int_{\mathbb R}|F(x+iy)|^2\,dx=\int_{\mathbb R}|\widehat F_0(\xi)|^2e^{-4\pi\xi y}\,d\xi,$$
所以
$$\sup_{y>0}\int_{\mathbb R}|\widehat F_0(\xi)|^2e^{-4\pi\xi y}\,d\xi=\|F\|_{H^2(\mathbb R^2_+)}^2<\infty.$$

这又蕴含 $\widehat F_0(\xi)=0$ 对几乎处处的 $\xi\in(-\infty,0)$ 成立。否则，存在正数 $a,b,c$，使 $|\widehat F_0(\xi)|\ge a$ 对集合 $E\subset(-\infty,-b)$ 中的 $\xi$ 成立，且 $m(E)\ge c$。于是 $\int_{\mathbb R}|\widehat F_0(\xi)|^2e^{-4\pi\xi y}\,d\xi\ge a^2ce^{4\pi by}$，右端当 $y\to\infty$ 时无限增长，矛盾。因此当 $\xi\in(-\infty,0)$ 时，$\widehat F_0(\xi)$ 几乎处处为零。

综上，对每个 $y>0$，$\widehat F_y(\xi)=\widehat F_0(\xi)e^{-2\pi\xi y}$，其中 $\widehat F_0\in L^2(0,\infty)$。由 Fourier 反演公式得到 (6)，这对 $H^2$ 中任意元素均成立，定理得证。

接下来讨论的第二个结果可视为上一章 Fatou 定理的半平面版本。

**定理 2.3**：设 $F\in H^2(\mathbb R^2_+)$。则当 $y\to0$ 时，$F(x+iy)\to F_0(x)$，并且以下两种极限意义都成立：

(i) 在 $L^2(\mathbb R)$ 范数下收敛；

(ii) 对几乎处处的 $x$ 收敛。

因此，按上述任一种意义，$F$ 都有边界值（记为 $F_0$）。函数 $F_0$ 有时称为 $F$ 的边界值函数（原文此处写作 $f$）。证明 (i) 由已知结果立即得到。事实上，若 $F_0$ 是 Fourier 变换为 $\widehat F_0$ 的 $L^2$ 函数，则
$$\|F(x+iy)-F_0(x)\|_{L^2(\mathbb R)}^2=\int_0^\infty|\widehat F_0(\xi)|^2|e^{-2\pi\xi y}-1|^2\,d\xi,$$
（原文此处将积分微分误印为 $dy$；积分变量为 $\xi$，应为 $d\xi$。）
由控制收敛定理，右端当 $y\to0$ 时趋于零。

为证明几乎处处收敛，我们建立 Poisson 积分表示式
$$
\tag{10}
\int_{\mathbb R}\widehat f(\xi)e^{-2\pi|\xi|y}e^{2\pi ix\xi}\,d\xi=\int_{\mathbb R}f(x-t)P_y(t)\,dt,
$$
其中
$$P_y(x)=\frac1\pi\frac{y}{y^2+x^2}$$
是 Poisson 核<sup>3</sup>。该恒等式对每个 $(x,y)\in\mathbb R^2_+$ 以及任意 $f\in L^2(\mathbb R)$ 均成立。为此，先记录下列初等积分公式：
$$
\tag{11}
\int_0^\infty e^{2\pi i\xi z}\,d\xi=\frac{i}{2\pi z},\qquad\operatorname{Im}(z)>0,
$$
以及
$$
\tag{12}
\int_{\mathbb R}e^{-2\pi|\xi|y}e^{2\pi i\xi x}\,d\xi=\frac1\pi\frac{y}{y^2+x^2},\qquad y>0.
$$
第一个公式由
$$\int_0^N e^{2\pi i\xi z}\,d\xi=\frac1{2\pi iz}\bigl[e^{2\pi iNz}-1\bigr]$$
令 $N\to\infty$ 立即得到。为证明第二个公式，将积分写为
$$\int_0^\infty e^{-2\pi\xi y}e^{2\pi i\xi x}\,d\xi+\int_0^\infty e^{-2\pi\xi y}e^{-2\pi i\xi x}\,d\xi,$$
再利用 (11)，其值为
$$\frac{i}{2\pi}\left[\frac1{x+iy}+\frac1{-x+iy}\right]=\frac1\pi\frac{y}{y^2+x^2}.$$

先在 $f$ 属于（例如）$\mathcal S$ 时证明 (10)。固定 $(x,y)\in\mathbb R^2_+$，考虑 $\mathbb R^2=\{(\xi,t)\}$ 上的函数 $\Phi(t,\xi)=f(t)e^{-2\pi i\xi t}e^{-2\pi|\xi|y}e^{2\pi i\xi x}$。
因为 $|\Phi(t,\xi)|=|f(t)|e^{-2\pi|\xi|y}$，且 $f$ 快速衰减，所以 $\Phi$ 在 $\mathbb R^2$ 上可积。由 Fubini 定理，
$$\int_{\mathbb R}\left(\int_{\mathbb R}\Phi(t,\xi)\,d\xi\right)dt=\int_{\mathbb R}\left(\int_{\mathbb R}\Phi(t,\xi)\,dt\right)d\xi.$$
右端显然是 $\int_{\mathbb R}\widehat f(\xi)e^{-2\pi|\xi|y}e^{2\pi i\xi x}\,d\xi$；根据 (12)，左端为 $\int_{\mathbb R}f(t)P_y(x-t)\,dt$。（原文该处将积分变量内的 $x-t$ 排印为 $x-y$；下式及卷积恒等式表明应为 $x-t$。）然而利用第二章恒等式 (6)，可得
$$\int_{\mathbb R}f(t)P_y(x-t)\,dt=\int_{\mathbb R}f(x-t)P_y(t)\,dt.$$
因此 (10) 对每个 $f\in\mathcal S$ 成立。

对一般的 $f\in L^2(\mathbb R)$，取 $\mathcal S$ 中数列 $\{f_n\}$，使 $f_n\to f$（且 $\widehat f_n\to\widehat f$）在 $L^2$ 范数下成立。对各 $f_n$ 对应的公式取极限，即得到 $f$ 的公式。事实上，由 Cauchy–Schwarz 不等式，
$$\left|\int_{\mathbb R}[\widehat f(\xi)-\widehat f_n(\xi)]e^{-2\pi|\xi|y}e^{2\pi i\xi x}\,d\xi\right|\le\|\widehat f-\widehat f_n\|_{L^2}\left(\int_{\mathbb R}e^{-4\pi|\xi|y}\,d\xi\right)^{1/2},$$
并且
$$\left|\int_{\mathbb R}[f(x-t)-f_n(x-t)]P_y(t)\,dt\right|\le\|f-f_n\|_{L^2}\left(\int_{\mathbb R}|P_y(t)|^2\,dt\right)^{1/2}.$$
对每个固定的 $(x,y)\in\mathbb R^2_+$，函数 $e^{-2\pi|\xi|y}$（$\xi\in\mathbb R$）和 $P_y(t)$（$t\in\mathbb R$）都属于 $L^2(\mathbb R)$，所以这两个右端趋于零。

建立 Poisson 积分表示式 (10) 后，回到给定的 $F\in H^2(\mathbb R^2_+)$。存在 $L^2$ 函数 $\widehat F_0(\xi)$（当 $\xi<0$ 时为零），使 (6) 成立。令 $F_0$ 是 Fourier 变换为 $\widehat F_0(\xi)$ 的 $L^2(\mathbb R)$ 函数。由 (10)（取 $f=F_0$），
$$F(x+iy)=\int_{\mathbb R}F_0(x-t)P_y(t)\,dt.$$
由于 $\{P_y\}$ 是恒等逼近，且可应用第三章定理 2.1，我们由此推出当 $y\to0$ 时 $F(x+iy)\to F_0(x)$ 对几乎处处的 $x$ 成立。不过还有一个小障碍需要处理：该定理的表述适用于 $L^1$ 函数，而不是 $L^2$ 函数。尽管如此，由于这族恒等逼近的性质，简单的“局部化”论证即可奏效。

只需证明，对任意固定的大数 $N$，当 $y\to0$ 时 $F(x+iy)\to F_0(x)$ 对几乎处处满足 $|x|<N$ 的 $x$ 成立。将 $F_0$ 分解为 $G+H$，其中 $G(x)=F_0(x)$ 当 $|x|\le2N$，而当 $|x|>2N$ 时 $G(x)=0$；于是当 $|x|\le2N$ 时 $H(x)=0$，且 $|H(x)|\le|F_0(x)|$。原文这一处将 $G$ 的支集区间两个不等号印反，译文依后文所需的紧支集与 $H$ 的支集作了订正。注意此时 $G\in L^1$，并且
$$\int_{\mathbb R}F_0(x-t)P_y(t)\,dt=\int_{\mathbb R}G(x-t)P_y(t)\,dt+\int_{\mathbb R}H(x-t)P_y(t)\,dt.$$
因此，由前述第三章定理，当 $|x|<N$ 时，右端第一个积分对几乎处处的 $x$ 收敛到 $G(x)=F_0(x)$。当 $|x|<N$ 且 $|t|<N$ 时，$|x-t|<2N$，故第二个积分的被积函数在 $|t|<N$ 时为零。因此，由 Cauchy–Schwarz 不等式，该积分至多为
$$\left(\int_{\mathbb R}|H(x-t)|^2\,dt\right)^{1/2}\left(\int_{|t|\ge N}|P_y(t)|^2\,dt\right)^{1/2}.$$
然而 $\left(\int_{\mathbb R}|H(x-t)|^2\,dt\right)^{1/2}\le\|F_0\|_{L^2}$，而容易验证当 $y\to0$ 时 $\int_{|t|\ge N}|P_y(t)|^2\,dt\to0$。故当 $|x|<N$ 时 $F(x+iy)\to F_0(x)$ 对几乎处处的 $x$ 成立。由于 $N$ 任意，定理 2.3 得证。

下面的评论有助于阐明上述定理的要点。

(i) 令 $S$ 是 $L^2(\mathbb R)$ 的子空间，由定理 2.3 中出现的所有边界函数 $F_0$ 组成。由于这些 $F_0$ 恰好是 Fourier 变换支持在半轴 $(0,\infty)$ 上的 $L^2$ 函数，所以 $S$ 是闭子空间。我们或许会认为 $S$ 由上半平面内全纯函数的边界值组成；但若不加上 Hardy 空间定义 (5) 中那样的定量限制，这种启发式说法并不准确。见练习 4。

(ii) 设 $P$ 是 $L^2$ 中子空间 $S$ 上的正交投影。容易看出，对任意 $f\in L^2(\mathbb R)$，$\widehat{(Pf)}(\xi)=\chi(\xi)\widehat f(\xi)$，其中 $\chi$ 是区间 $(0,\infty)$ 的示性函数。算子 $P$ 还与 Cauchy 积分密切相关。事实上，若 $F$ 是 $H^2(\mathbb R^2_+)$ 中边界函数（按定理 2.3）为 $P(f)$ 的唯一元素，则
$$F(z)=\frac1{2\pi i}\int_{\mathbb R}\frac{f(t)}{t-z}\,dt,\qquad z\in\mathbb R^2_+.$$
为证明此式，只需验证对任意 $f\in L^2(\mathbb R)$ 及固定的 $z=x+iy\in\mathbb R^2_+$，都有
$$\int_0^\infty\widehat f(\xi)e^{2\pi i\xi z}\,d\xi=\frac1{2\pi i}\int_{\mathbb R}\frac{f(t)}{t-z}\,dt.$$
证明方法与 Poisson 积分表示式 (10) 相同，只需在此处使用恒等式 (11) 而非 (12)。细节留给读者。读者还可注意到，此处上半平面的 Cauchy 积分与第四章第 4 节例 2 中单位圆盘的相应版本十分相似。

(iii) 类比第四章练习 30 所讨论的周期情形，将 $\mathbb R$ 上的 Fourier 乘子算子 $T$ 定义为 $L^2(\mathbb R)$ 上由一个有界函数 $m$（乘子）确定的线性算子，满足对任意 $f\in L^2(\mathbb R)$，$\widehat{(Tf)}(\xi)=m(\xi)\widehat f(\xi)$。上面的正交投影 $P$ 就是这样的算子，其乘子为示性函数 $\chi(\xi)$。与此密切相关的另一算子是 Hilbert 变换 $H$，它由恒等式 $P=\frac{I+iH}{2}$ 定义。因此 $H$ 是 Fourier 乘子算子，其对应乘子为 $\frac1i\operatorname{sgn}(\xi)$。$H$ 的许多重要性质之一是它与共轭调和函数的联系。事实上，若 $f\in L^2(\mathbb R)$ 是实值函数，则 $f$ 和 $H(f)$ 分别是 Hardy 空间中某个函数边界值的实部和虚部。关于 Hilbert 变换的更多内容见练习 9、10 及下文问题 5。

<sup>2</sup>更多动机及一些初等背景材料可见第二册第四章定理 3.5。

<sup>3</sup>这是实直线上与第四章圆周恒等式 (3) 相对应的公式。

