---
title: Real Analysis 第五章 习题与问题
date: 2026-10-20T16:42:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 30
---

# 5 Hilbert 空间：若干例子

## 5 练习

1. 设 $f\in L^2(\mathbb R^d)$，$k\in L^1(\mathbb R^d)$。

   (a) 证明卷积 $(f*k)(x)=\int f(x-y)k(y)\,dy$ 对几乎处处的 $x$ 收敛。

   (b) 证明 $\|f*k\|_{L^2(\mathbb R^d)}\le\|f\|_{L^2(\mathbb R^d)}\|k\|_{L^1(\mathbb R^d)}$。

   (c) 证明对几乎处处的 $\xi$，有 $\widehat{(f*k)}(\xi)=\widehat k(\xi)\widehat f(\xi)$。

   (d) 卷积算子 $Tf=f*k$ 是 Fourier 乘子算子，其乘子为 $m(\xi)=\widehat k(\xi)$。

   **提示**：见第二章练习 21。

2. 考虑 Mellin 变换。先对 $\mathbb R_+=\{t\in\mathbb R:t>0\}$ 上紧支集连续函数定义，并令 $x\in\mathbb R$：
$$Mf(x)=\int_0^\infty f(t)t^{ix-1}\,dt.$$
证明 $(2\pi)^{-1/2}M$ 延拓为从 $L^2(\mathbb R_+,dt/t)$ 到 $L^2(\mathbb R)$ 的酉算子。Mellin 变换在具有乘法结构的 $\mathbb R_+$ 上，起着与具有加法结构的 $\mathbb R$ 上 Fourier 变换相同的作用。

3. 设 $F(z)$ 是上半平面中的有界全纯函数。用以下两种方法证明当 $y\to0$ 时，$F(x+iy)$ 对几乎处处的 $x$ 有极限。

   (a) 利用 $F(z)/(z+i)\in H^2(\mathbb R^2_+)$。

   (b) 注意 $G(z)=F\!\left(i\frac{1-z}{1+z}\right)$ 是单位圆盘中的有界全纯函数，并使用上一章练习 17。

4. 在上半平面内考虑 $F(z)=e^{i/z}/(z+i)$。注意，对每个 $y>0$ 以及 $y=0$，都有 $F(x+iy)\in L^2(\mathbb R)$。还注意到原文声称当 $|z|\to0$ 时 $F(z)\to0$；但这与所给函数不符（例如沿 $z=iy$ 趋近原点时会增长），结合函数在无穷远处的行为，原文此处很可能应为 $|z|\to\infty$。然而 $F\notin H^2(\mathbb R^2_+)$。为什么？

5. 对 $a<b$，令 $S_{a,b}$ 表示条带 $\{z=x+iy:a<y<b\}$。定义 $H^2(S_{a,b})$ 为 $S_{a,b}$ 上满足
$$\|F\|_{H^2(S_{a,b})}^2=\sup_{a<y<b}\int_{\mathbb R}|F(x+iy)|^2\,dx<\infty$$
的全纯函数 $F$ 所成的空间。$H^2(S_{a,\infty})$ 与 $H^2(S_{-\infty,b})$ 分别按上、下半平面 $\{z=x+iy:y>a\}$ 与 $\{z=x+iy:y<b\}$ 上 Hardy 空间的显然方式定义。

   (a) 证明 $F\in H^2(S_{a,b})$ 当且仅当 $F$ 可写为
   $$F(z)=\int_{\mathbb R}f(\xi)e^{-2\pi iz\xi}\,d\xi,$$
   其中
   $$\int_{\mathbb R}|f(\xi)|^2\bigl(e^{4\pi a\xi}+e^{4\pi b\xi}\bigr)\,d\xi<\infty.$$

   (b) 证明每个 $F\in H^2(S_{a,b})$ 都可分解为 $F=G_1+G_2$，其中 $G_1\in H^2(S_{a,\infty})$ 且 $G_2\in H^2(S_{-\infty,b})$。

   (c) 证明当 $a<y<b$ 且 $y\to a$ 时，$F(x+iy)=F_a(x)$ 在 $L^2$ 范数下及几乎处处收敛；当 $y\to b$ 时也有相应结论。

6. 设 $\Omega$ 是 $\mathbb C=\mathbb R^2$ 中的开集，令 $\mathcal H$ 为 $L^2(\Omega)$ 中由 $\Omega$ 上的全纯函数组成的子空间。证明 $\mathcal H$ 是 $L^2(\Omega)$ 的闭子空间，因而在内积
$$ (f,g)=\int_\Omega f(z)\overline{g(z)}\,dx\,dy,\qquad z=x+iy,$$
下为 Hilbert 空间。

   **提示**：证明对 $f\in\mathcal H$，有
   $$|f(z)|\le\frac{c}{d(z,\Omega^c)}\|f\|\quad(z\in\Omega),$$
   其中 $c=\pi^{-1/2}$，并使用平均值性质 (9)。于是若 $\{f_n\}$ 是 $\mathcal H$ 中的 Cauchy 序列，则它在 $\Omega$ 的每个紧子集上一致收敛。

7. 延续上一题，证明以下结论。

   (a) 若 $\{\varphi_n\}_{n=0}^\infty$ 是 $\mathcal H$ 的标准正交基，则对 $z\in\Omega$，
   $$\sum_{n=0}^\infty|\varphi_n(z)|^2\le\frac{c^2}{d(z,\Omega^c)^2}.$$

   (b) 级数
   $$B(z,w)=\sum_{n=0}^\infty\varphi_n(z)\overline{\varphi_n(w)}$$
   对 $(z,w)\in\Omega\times\Omega$ 绝对收敛，并且与 $\mathcal H$ 的标准正交基 $\{\varphi_n\}$ 的选取无关。

   (c) 为证明 (b)，可利用以下性质刻画称为 Bergman 核的函数 $B(z,w)$。令 $T$ 是 $L^2(\Omega)$ 上由
   $$Tf(z)=\int_\Omega B(z,w)f(w)\,du\,dv,\qquad w=u+iv,$$
   定义的线性变换。则 $T$ 是从 $L^2(\Omega)$ 到 $\mathcal H$ 的正交投影。

   (d) 设 $\Omega$ 是单位圆盘，则 $f\in\mathcal H$ 当且仅当 $f(z)=\sum_{n=0}^\infty a_nz^n$，且
   $$\sum_{n=0}^\infty|a_n|^2(n+1)^{-1}<\infty.$$
   此外，序列 $\left\{z^n\sqrt{(n+1)/\pi}\right\}_{n=0}^\infty$ 是 $\mathcal H$ 的标准正交基，并且此时
   $$B(z,w)=\frac1{\pi(1-z\overline w)^2}.$$

8. 延续练习 6，设 $\Omega$ 是上半平面 $\mathbb R^2_+$。则每个 $f\in\mathcal H$ 都可表示为
$$
\tag{34}
f(z)=\sqrt{4\pi}\int_0^\infty\widehat f_0(\xi)e^{2\pi i\xi z}\,d\xi,\qquad z\in\mathbb R^2_+,
$$
其中 $\int_0^\infty|\widehat f_0(\xi)|^2\,d\xi/\xi<\infty$。此外，由 (34) 给出的映射 $\widehat f_0\mapsto f$ 是从 $L^2((0,\infty),d\xi/\xi)$ 到 $\mathcal H$ 的酉映射。

9. 设 $H$ 是 Hilbert 变换。验证：

   (a) $H^*=-H$、$H^2=-I$，且 $H$ 是酉算子。

   (b) 若 $\tau_h$ 是平移算子，$\tau_h(f)(x)=f(x-h)$，则 $H$ 与 $\tau_h$ 可交换，即 $\tau_hH=H\tau_h$。

   (c) 若 $\delta_a$ 是伸缩算子，$\delta_a(f)(x)=f(ax)$（$a>0$），则 $H$ 与 $\delta_a$ 可交换，即 $\delta_aH=H\delta_a$。

下方问题 5 给出一个逆命题。

10. 设 $f\in L^2(\mathbb R)$，且 $u(x,y)$ 是 $f$ 的 Poisson 积分，即 $u=(f*P_y)(x)$，如上文 (10) 所给。令 $v(x,y)=(Hf*P_y)(x)$，即 $f$ 的 Hilbert 变换的 Poisson 积分。证明：

    (a) $F(x+iy)=u(x,y)+iv(x,y)$ 在上半平面 $\mathbb R^2_+$ 中全纯，因此 $u,v$ 是共轭调和函数。并且 $f=\lim_{y\to0}u(x,y)$，$Hf=\lim_{y\to0}v(x,y)$。

    (b) $F(z)=\frac1{\pi i}\int_{\mathbb R}\frac{f(t)}{t-z}\,dt$。

    (c) $v(x,y)=f*Q_y$，其中 $Q_y(x)=\frac1\pi\frac{x}{x^2+y^2}$ 是共轭 Poisson 核。

   **提示**：注意 $\frac{i}{\pi z}=P_y(x)+iQ_y(x)$，其中 $z=x+iy$。

11. 证明
$$\left\{\frac1{\pi^{1/2}(i+z)}\left(\frac{i-z}{i+z}\right)^n\right\}_{n=0}^\infty$$
是 $H^2(\mathbb R^2_+)$ 的标准正交基。注意，$\left\{\frac1{\pi^{1/2}(i+x)}\left(\frac{i-x}{i+x}\right)^n\right\}_{n=0}^\infty$ 是 $L^2(\mathbb R)$ 的标准正交基；见上一章练习 9。

   **提示**：只需证明，若 $F\in H^2(\mathbb R^2_+)$ 且
   $$\int_{-\infty}^{\infty}F(x)\frac{(x+i)^n}{(x-i)^{n+1}}\,dx=0\quad(n=0,1,2,\ldots),$$
   则 $F=0$。利用 Cauchy 积分公式证明
   $$\left.\left(\frac d{dz}\right)^n\bigl(F(z)(z+i)^n\bigr)\right|_{z=i}=0,$$
   从而对 $n=0,1,2,\ldots$，都有 $F^{(n)}(i)=0$。

12. 考虑不等式
$$\|u\|_{L^2(\Omega)}\le c\|L(u)\|_{L^2(\Omega)}$$
是否能对无界开集 $\Omega$ 成立。

   (a) 假设 $d\ge2$。证明：对每个常系数偏微分算子 $L$，都存在无界连通开集 $\Omega$，使上述不等式对所有 $u\in C_0^\infty(\Omega)$ 成立。

   (b) 证明：对所有 $u\in C_0^\infty(\mathbb R^d)$ 有
   $$\|u\|_{L^2(\mathbb R^d)}\le c\|L(u)\|_{L^2(\mathbb R^d)}$$
   当且仅当对所有 $\xi$ 都有 $|P(\xi)|\ge c>0$，其中 $P$ 是 $L$ 的特征多项式。

   **提示**：(a) 先考虑 $L=(\partial/\partial x_1)^n$ 与条带 $\{x:-1<x_1<1\}$。

13. 设 $L$ 是常系数线性偏微分算子。证明当 $d\ge2$ 时，$L(u)=0$ 且 $u\in C^\infty(\mathbb R^d)$ 的解所成线性空间不是有限维的。

   **提示**：考虑 $P(\zeta)$ 的零点 $\zeta\in\mathbb C^d$，其中 $P$ 是 $L$ 的特征多项式。

14. 设 $F,G$ 是有界区间 $[a,b]$ 上的两个可积函数。证明 $G$ 是 $F$ 的弱导数，当且仅当可以在一个零测集上修改 $F$，使得所得函数绝对连续且 $F'(x)=G(x)$ 对几乎处处的 $x$ 成立。

   **提示**：若 $G$ 是 $F$ 的弱导数，用逼近论证说明
   $$\int_a^bG(x)\varphi(x)\,dx=-\int_a^bF(x)\varphi'(x)\,dx$$
   对图 9 所示的函数 $\varphi$ 成立。

   ![图 9：练习 14 中的函数 $\varphi$](images/第五章-图9.png)

15. 设 $f\in L^2(\mathbb R^d)$。证明存在 $g\in L^2(\mathbb R^d)$，使得
$$\left(\frac\partial{\partial x}\right)^\alpha f(x)=g(x)$$
在弱意义下成立，当且仅当
$$ (2\pi i\xi)^\alpha\widehat f(\xi)=\widehat g(\xi)\in L^2(\mathbb R^d).$$

16. Sobolev 嵌入定理。设 $n$ 是严格大于 $d/2$ 的最小整数。若 $f\in L^2(\mathbb R^d)$，且对所有 $1\le|\alpha|\le n$，$f$ 的弱导数 $\left(\frac\partial{\partial x}\right)^\alpha f$ 都属于 $L^2(\mathbb R^d)$，则可在零测集上修改 $f$，使其连续且有界。

   **提示**：用 $\widehat f$ 表示 $f$，并用 Cauchy–Schwarz 不等式证明 $\widehat f\in L^1(\mathbb R^d)$。

17. 当 $n=d/2$ 时，Sobolev 嵌入定理的结论不成立。考虑 $d=2$，令 $f(x)=\bigl(\log(1/|x|)\bigr)^\alpha\eta(x)$，其中 $\eta$ 是光滑截断函数，在原点附近等于 $1$，而当 $|x|\ge1/2$ 时等于 $0$。取 $0<\alpha<1/2$。

   (a) 验证 $\partial f/\partial x_1$ 与 $\partial f/\partial x_2$ 在弱意义下属于 $L^2$。

   (b) 证明不能在零测集上修改 $f$，使所得函数在原点连续。

18. 考虑常系数线性偏微分算子
$$L=\sum_{|\alpha|\le n}a_\alpha\left(\frac\partial{\partial x}\right)^\alpha.$$
令
$$P(\xi)=\sum_{|\alpha|\le n}a_\alpha(2\pi i\xi)^\alpha$$
为 $L$ 的特征多项式。若存在 $c>0$，使对所有充分大的 $\xi$ 都有
$$|P(\xi)|\ge c|\xi|^n,$$
则称微分算子 $L$ 为椭圆的。

   (a) 验证 $L$ 椭圆，当且仅当 $\sum_{|\alpha|=n}a_\alpha(2\pi\xi)^\alpha$ 仅在 $\xi=0$ 处为零。

   (b) 若 $L$ 椭圆，证明存在 $c>0$，使对所有 $\varphi\in C_0^\infty(\mathbb R^d)$ 及 $|\alpha|\le n$，有
   $$\left\|\left(\frac\partial{\partial x}\right)^\alpha\varphi\right\|_{L^2(\mathbb R^d)}\le c\left(\|L\varphi\|_{L^2(\mathbb R^d)}+\|\varphi\|_{L^2(\mathbb R^d)}\right).$$
   原文此处将测试函数空间印为 $C_0^\infty(\Omega)$，但不等式两侧均在 $\mathbb R^d$ 上取范数，且本题未另行定义 $\Omega$；译文依上下文写为 $C_0^\infty(\mathbb R^d)$。

   (c) 反过来，若 (b) 成立，则 $L$ 椭圆。

19. 设 $u$ 在穿孔单位圆盘 $D^*=\{z\in\mathbb C:0<|z|<1\}$ 中调和。

   (a) 证明若 $u$ 在原点处也连续，则 $u$ 在整个单位圆盘中调和。

   **提示**：证明 $u$ 弱调和。

   (b) 证明穿孔单位圆盘上的 Dirichlet 问题一般不可解。

20. 设 $F$ 是单位圆盘闭包 $\overline D$ 上的连续函数，在开圆盘 $D$ 上属于 $C^1$，并且 $\int_D|\nabla F|^2<\infty$。令 $f(e^{i\theta})$ 表示 $F$ 在单位圆周上的限制，并写作 $f(e^{i\theta})\sim\sum_{n=-\infty}^{\infty}a_ne^{in\theta}$。证明 $\sum_{n=-\infty}^{\infty}|n|\,|a_n|^2<\infty$。

   **提示**：写作 $F(re^{i\theta})\sim\sum_{n=-\infty}^{\infty}F_n(r)e^{in\theta}$，其中 $F_n(1)=a_n$。用极坐标表示 $\int_D|\nabla F|^2$，并利用对 $L\ge2$ 成立的不等式
   $$\frac12|F(1)|^2\le L^{-1}\int_{1/2}^1|F'(r)|^2\,dr+L\int_{1/2}^1|F(r)|^2\,dr,$$
   对 $F=F_n$、$L=|n|$ 应用此式。

## 6 问题

1. 设 $F_0(x)\in L^2(\mathbb R)$。存在整函数 $F$，使得对所有 $z\in\mathbb C$ 有 $|F(z)|\le Ae^{a|z|}$，且 $F_0(x)=F(x)$ 对几乎处处的 $x\in\mathbb R$ 成立，其充要条件是：当 $|\xi|>a/(2\pi)$ 时，$\widehat F_0(\xi)=0$。

   **提示**：考虑正则化 $F^\epsilon(z)=\int_{-\infty}^{\infty}F(z-t)\varphi_\epsilon(t)\,dt$，并将第二册第四章定理 3.3 中的论证用于它。

2. 设 $\Omega$ 是 $\mathbb R^2$ 中的有界开集。边界 Lipschitz 弧 $\gamma$ 是 $\partial\Omega$ 的一部分，经过坐标轴旋转后可表示为
$$\gamma=\{(x_1,x_2):x_2=\eta(x_1),\ a\le x_1\le b\},$$
其中 $a<b$ 且 $\gamma\subset\partial\Omega$。此外，假设
$$
\tag{35}
|\eta(x_1)-\eta(x'_1)|\le M|x_1-x'_1|\quad\text{只要 }x_1,x'_1\in[a,b],
$$
并且若 $\gamma_\delta=\{(x_1,x_2):x_2-\delta\le\eta(x_1)\le x_2\}$，则对某个 $\delta>0$，$\gamma_\delta\cap\Omega=\varnothing$。（若 $\eta\in C^1([a,b])$，则条件 (35) 成立。）

   假设存在有限个开圆盘 $D_1,D_2,\ldots,D_N$，使得 $\bigcup_jD_j$ 包含 $\partial\Omega$，并且对每个 $j$，$\partial\Omega\cap D_j$ 是一条边界 Lipschitz 弧（见图 10）。证明 $\Omega$ 满足定理 4.12 的外三角形条件，从而边值问题可解。

   ![图 10：边界由 Lipschitz 弧构成的区域](images/第五章-图10.png)

3.* 设有界区域 $\Omega$ 的边界是一条闭的简单连续曲线。证明 $\Omega$ 上的边值问题可解。事实上，存在单位圆盘 $D$ 到 $\Omega$ 的保角映射 $\Phi$，它可延拓为从 $\overline D$ 到 $\overline\Omega$ 的连续双射。（见第二册第八章第 1.3 节及问题 6*。）

4. 考虑图 11 所示的 $\mathbb R^2$ 中两个区域 $\Omega$。

   ![图 11：具有尖点的区域](images/第五章-图11.png)

   区域 I 的边界是一条光滑曲线，但有一个内尖点。区域 II 与之类似，只是具有外尖点。由问题 3 的结论，I、II 两个区域都满足边值问题可解。然而，II 满足外三角形条件，而 I 不满足。

5. 设 $T$ 是 $L^2(\mathbb R^d)$ 上的 Fourier 乘子算子。也就是说，存在有界函数 $m$，使对所有 $f\in L^2(\mathbb R^d)$，有 $\widehat{(Tf)}(\xi)=m(\xi)\widehat f(\xi)$。证明 $T$ 与平移可交换，即对所有 $h\in\mathbb R^d$，$\tau_hT=T\tau_h$，其中 $\tau_h(f)(x)=f(x-h)$。反过来，证明任何与平移可交换的 $L^2(\mathbb R^d)$ 上有界算子都是 Fourier 乘子算子。

   **提示**：只需证明，若有界算子 $\widehat T$ 与乘以指数函数 $e^{2\pi i\xi\cdot h}$（$h\in\mathbb R^d$）的算子可交换，则存在 $m$ 使得对所有 $g\in L^2(\mathbb R^d)$，$\widehat T g(\xi)=m(\xi)g(\xi)$。为此先证明，对所有 $g\in L^2(\mathbb R^d)$，只要 $\Phi\in C_0^\infty(\mathbb R^d)$，就有
   $$\widehat T(\Phi g)=\Phi\widehat T(g).$$
   接着取充分大的 $N$，并选取在球 $|\xi|\le N$ 上等于 $1$ 的 $\Phi$。当 $|\xi|\le N$ 时令 $m(\xi)=\widehat T(\Phi)(\xi)$。

   作为上述定理的推论，证明：若 $T$ 是 $L^2(\mathbb R)$ 上与平移和伸缩（见上方练习 9）都可交换的有界算子，则：

   (a) 若 $(Tf)(-x)=T(f(-x))$，则 $T=cI$，其中 $c$ 是适当常数，$I$ 是恒等算子。

   (b) 若 $(Tf)(-x)=-T(f(-x))$，则 $T=cH$，其中 $c$ 是适当常数，$H$ 是 Hilbert 变换。

6. 本问题展示了 $L^1(\mathbb R^d)$ 与 $L^2(\mathbb R^d)$ 上分析之间的差别。回忆：若 $f$ 在 $\mathbb R^d$ 上局部可积，则极大函数 $f^*$ 定义为
$$f^*(x)=\sup_{x\in B}\frac1{m(B)}\int_B|f(y)|\,dy,$$
其中上确界取遍所有包含点 $x$ 的球。完成下列证明提纲，以证明存在常数 $C$，使得
$$\|f^*\|_{L^2(\mathbb R^d)}\le C\|f\|_{L^2(\mathbb R^d)}.$$
换言之，将 $f$ 映为 $f^*$ 的映射（虽然不是线性的）在 $L^2(\mathbb R^d)$ 上有界。这与 $L^1(\mathbb R^d)$ 上的情形显著不同，正如第三章所见。

   (a) 对每个 $\alpha>0$，证明若 $f\in L^2(\mathbb R^d)$，则
   $$m(\{x:f^*(x)>\alpha\})\le\frac{2A}{\alpha}\int_{|f|>\alpha/2}|f(x)|\,dx,$$
   其中取 $A=3^d$ 即可。

   **提示**：考虑 $f_1(x)=f(x)$，若 $|f(x)|\ge\alpha/2$；否则令 $f_1(x)=0$。验证 $f_1\in L^1(\mathbb R^d)$，且
   $$\{x:f^*(x)>\alpha\}\subset\{x:f_1^*(x)>\alpha/2\}.$$

   (b) 证明
   $$\int_{\mathbb R^d}|f^*(x)|^2\,dx=2\int_0^\infty\alpha\,m(E_\alpha)\,d\alpha,$$
   其中 $E_\alpha=\{x:f^*(x)>\alpha\}$。

   (c) 证明 $\|f^*\|_{L^2(\mathbb R^d)}\le C\|f\|_{L^2(\mathbb R^d)}$。
