---
title: Real Analysis 第四章 习题与问题
date: 2026-10-20T16:10:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 24
---

# 4 Hilbert 空间：导论

## 7 练习

1. 证明 Hilbert 空间定义中的性质 (i) 和 (ii) 蕴含性质 (iii)：Cauchy–Schwarz 不等式 $|(f,g)|\le\|f\|\,\|g\|$ 以及三角不等式 $\|f+g\|\le\|f\|+\|g\|$。**提示**：证明第一个不等式时，考虑 $(f+\lambda g,f+\lambda g)$ 关于 $\lambda$ 的正二次函数；证明第二个不等式时，将 $\|f+g\|^2$ 写成 $(f+g,f+g)$。

2. Cauchy–Schwarz 不等式取等号时有如下结论：若 $|(f,g)|=\|f\|\,\|g\|$ 且 $g\ne0$，则存在标量 $c$ 使 $f=cg$。**提示**：设 $\|f\|=\|g\|=1$ 且 $(f,g)=1$。此时 $f-g$ 与 $g$ 正交，而 $f=f-g+g$，故 $\|f\|^2=\|f-g\|^2+\|g\|^2$。

3. 注意，对 Hilbert 空间 $\mathcal H$ 中任意 $f,g$，有 $\|f+g\|^2=\|f\|^2+\|g\|^2+2\operatorname{Re}(f,g)$。据此验证恒等式 $\|f+g\|^2+\|f-g\|^2=2(\|f\|^2+\|g\|^2)$。

4. 根据定义证明 $\ell^2(\mathbb Z)$ 是完备且可分的。

5. 建立 $L^2(\mathbb R^d)$ 与 $L^1(\mathbb R^d)$ 之间的下列关系。

   (a) 包含关系 $L^2(\mathbb R^d)\subset L^1(\mathbb R^d)$ 和 $L^1(\mathbb R^d)\subset L^2(\mathbb R^d)$ 均不成立。

   (b) 若 $f$ 支持在有限测度集 $E$ 上且 $f\in L^2(\mathbb R^d)$，对 $f\chi_E$ 应用 Cauchy–Schwarz 不等式可知 $f\in L^1(\mathbb R^d)$，并且
   $$\|f\|_{L^1(\mathbb R^d)}\le m(E)^{1/2}\|f\|_{L^2(\mathbb R^d)}.$$

   (c) 若 $f$ 有界（$|f(x)|\le M$）且 $f\in L^1(\mathbb R^d)$，则 $f\in L^2(\mathbb R^d)$，并且
   $$\|f\|_{L^2(\mathbb R^d)}\le M^{1/2}\|f\|_{L^1(\mathbb R^d)}^{1/2}.$$

   **提示**：(a) 可考虑 $f(x)=|x|^{-\alpha}$，分别取 $|x|\le1$ 和 $|x|>1$。

6. 证明下列空间是 $L^2(\mathbb R^d)$ 的稠密子空间。

   (a) 简单函数。

   (b) 紧支集连续函数。

7. 设 $\{\varphi_k\}_{k=1}^{\infty}$ 是 $L^2(\mathbb R^d)$ 的一组标准正交基。证明集合 $\{\varphi_{k,j}\}_{1\le k,j<\infty}$，其中 $\varphi_{k,j}(x,y)=\varphi_k(x)\varphi_j(y)$，是 $L^2(\mathbb R^d\times\mathbb R^d)$ 的一组标准正交基。**提示**：先用 Fubini 定理验证 $\{\varphi_{k,j}\}$ 是标准正交系。其次，对每个 $j$，考虑 $F_j(x)=\int_{\mathbb R^d}F(x,y)\overline{\varphi_j(y)}\,dy$。若假设对所有 $k,j$ 都有 $(F,\varphi_{k,j})=0$，则 $\int F_j(x)\overline{\varphi_k(x)}\,dx=0$。

8. 设 $\eta(t)$ 是区间 $[a,b]$ 上固定的严格正连续函数。定义 $\mathcal H_\eta=L^2([a,b],\eta)$ 为所有满足
$$\int_a^b |f(t)|^2\eta(t)\,dt<\infty$$
的 $[a,b]$ 上可测函数所成的空间，并在 $\mathcal H_\eta$ 上定义内积
$$
(f,g)_\eta=\int_a^b f(t)\overline{g(t)}\eta(t)\,dt.
$$

   (a) 证明 $\mathcal H_\eta$ 是 Hilbert 空间，并且映射 $U:f\mapsto\eta^{1/2}f$ 给出 $\mathcal H_\eta$ 与通常的 $L^2([a,b])$ 之间的酉对应。

   (b) 将此结论推广到 $\eta$ 不一定连续的情形。

9. 令 $\mathcal H_1=L^2([−\pi,\pi])$，将区间 $[−\pi,\pi]$ 视为单位圆；其元素是单位圆上的函数 $F(e^{i\theta})$，内积为
$$
(F,G)=\frac1{2\pi}\int_{-\pi}^{\pi}F(e^{i\theta})\overline{G(e^{i\theta})}\,d\theta.
$$
令 $\mathcal H_2=L^2(\mathbb R)$。利用将 $\mathbb R$ 映到单位圆的映射
$$
x\longmapsto\frac{i-x}{i+x},
$$
证明：

   (a) 对应关系 $U:F\mapsto f$，其中
   $$f(x)=\frac1{\pi^{1/2}(i+x)}F\left(\frac{i-x}{i+x}\right),$$
   给出从 $\mathcal H_1$ 到 $\mathcal H_2$ 的酉映射。

   (b) 因而
   $$\left\{\frac1{\pi^{1/2}}\left(\frac{i-x}{i+x}\right)^n\frac1{i+x}\right\}_{n=-\infty}^{\infty}$$
   是 $L^2(\mathbb R)$ 的一组标准正交基。

10. 设 $S$ 是 Hilbert 空间 $\mathcal H$ 的一个子空间。证明 $(S^\perp)^\perp$ 是包含 $S$ 的最小闭子空间。

11. 设 $P$ 是 Hilbert 空间 $\mathcal H$ 中闭子空间 $S$ 所对应的正交投影，即
$$
P(f)=f\text{，当 }f\in S;\qquad P(f)=0\text{，当 }f\in S^\perp.
$$

   (a) 证明 $P^2=P$ 且 $P^*=P$。

   (b) 反过来，若 $P$ 是满足 $P^2=P$ 且 $P^*=P$ 的任意有界算子，证明 $P$ 是某个闭子空间上的正交投影。

   (c) 利用 $P$ 证明：若 $S$ 是可分 Hilbert 空间的闭子空间，则 $S$ 也是可分 Hilbert 空间。

12. 设 $E$ 是 $\mathbb R^d$ 的可测子集，$S$ 是 $L^2(\mathbb R^d)$ 中由几乎处处在 $E$ 外为零的函数组成的子空间。证明 $S$ 上的正交投影 $P$ 由 $P(f)=\chi_E\cdot f$ 给出，其中 $\chi_E$ 是 $E$ 的示性函数。

13. 设 $P_1,P_2$ 分别是子空间 $S_1,S_2$ 上的一对正交投影。则 $P_1P_2$ 是正交投影，当且仅当 $P_1,P_2$ 可交换，即 $P_1P_2=P_2P_1$。此时 $P_1P_2$ 投影到 $S_1\cap S_2$ 上。

14. 设 $\mathcal H,\mathcal H'$ 是预 Hilbert 空间 $\mathcal H_0$ 的两个完备化。证明存在一个从 $\mathcal H$ 到 $\mathcal H'$ 的酉映射，且该映射在 $\mathcal H_0$ 上是恒等映射。**提示**：若 $f\in\mathcal H$，取 $\mathcal H_0$ 中收敛到 $f$ 的 Cauchy 数列 $\{f_n\}$。该数列也在 $\mathcal H'$ 中收敛到某个 $f'$。映射 $f\mapsto f'$ 即为所求酉映射。

15. 设 $T$ 是从 $\mathcal H_1$ 到 $\mathcal H_2$ 的任意线性变换。若 $\mathcal H_1$ 是有限维的，则 $T$ 自动有界。（若不假设 $\mathcal H_1$ 有限维，这可能不成立；见下文问题 1。）

16. 令 $F_0(z)=1/(1-z)^i$。

   (a) 验证在单位圆盘内 $|F_0(z)|\le e^{\pi/2}$，但 $\lim_{r\to1}F_0(r)$ 不存在。**提示**：注意 $|F_0(r)|=1$，且当 $r\to1$ 时 $F_0(r)$ 在 $1$ 与 $−1$ 之间无穷多次振荡。

   (b) 设 $\{\alpha_n\}_{n=1}^{\infty}$ 是有理数的一个枚举，并令
   $$F(z)=\sum_{j=1}^{\infty}\delta^jF_0(ze^{-i\alpha_j}),$$
   其中 $\delta$ 充分小。证明当 $\theta=\alpha_j$ 时 $\lim_{r\to1}F(re^{i\theta})$ 不存在。因此，$F$ 在单位圆周上一稠密的点集处没有径向极限。

17. Fatou 定理可以通过允许点在更大的区域内趋近边界而推广如下。对每个 $0<s<1$ 以及单位圆上的点 $z$，考虑区域 $\Gamma_s(z)$，它是包含 $z$ 和闭圆盘 $D_s(0)$ 的最小闭凸集。换言之，$\Gamma_s(z)$ 由连接 $z$ 与 $D_s(0)$ 中各点的所有线段组成。在点 $z$ 附近，$\Gamma_s(z)$ 看起来像一个三角形，见图 2。

   若定义在开单位圆盘上的函数 $F$ 对每个 $0<s<1$ 都有极限
   $$\lim_{\substack{w\to z\\w\in\Gamma_s(z)}}F(w),$$
   则称 $F$ 在圆周上的点 $z$ 有非切向极限。证明：若 $F$ 在开单位圆盘内全纯且有界，则 $F$ 在单位圆周几乎处处有非切向极限。**提示**：证明函数 $f$ 的 Poisson 积分在 $f$ 的每个 Lebesgue 点都有非切向极限。

   ![第 4 章图 2：区域 Γ_s(z)](images/第四章-图2.png)

18. 设 $\mathcal H$ 是 Hilbert 空间，$\mathcal L(\mathcal H)$ 是 $\mathcal H$ 上所有有界线性算子组成的向量空间。对 $T\in\mathcal L(\mathcal H)$，定义算子范数
$$\|T\|=\inf\{B:\|Tv\|\le B\|v\|,\text{ 对所有 }v\in\mathcal H\}.$$

   (a) 证明只要 $T_1,T_2\in\mathcal L(\mathcal H)$，就有 $\|T_1+T_2\|\le\|T_1\|+\|T_2\|$。

   (b) 证明
   $$
   d(T_1,T_2)=\|T_1-T_2\|
   $$
   在 $\mathcal L(\mathcal H)$ 上定义一个度量。

   (c) 证明度量 $d$ 下的 $\mathcal L(\mathcal H)$ 是完备的。

19. 设 $T$ 是 Hilbert 空间上的有界线性算子。证明
$$\|TT^*\|=\|T^*T\|=\|T\|^2=\|T^*\|^2.$$

20. 设 $\mathcal H$ 是无限维 Hilbert 空间。我们已经见过一个数列 $\{f_n\}\subset\mathcal H$，满足对所有 $n$ 都有 $\|f_n\|=1$，但它没有在 $\mathcal H$ 中收敛的子列。然而，证明对任意满足 $\|f_n\|=1$ 的数列，都存在 $f\in\mathcal H$ 和子列 $\{f_{n_k}\}$，使得对所有 $g\in\mathcal H$，
$$\lim_{k\to\infty}(f_{n_k},g)=(f,g).$$
称 $\{f_{n_k}\}$ 弱收敛到 $f$。**提示**：令 $g$ 遍历 $\mathcal H$ 的一组标准正交基，并使用对角化论证。随后可通过给出 $f$ 关于所选基的级数展开来定义 $f$。

21. 在 Hilbert 空间 $\mathcal H$ 中，有界算子数列 $\{T_n\}$ 可以按几种不同意义收敛到有界算子 $T$。首先是范数收敛，即 $n\to\infty$ 时 $\|T_n-T\|\to0$。其次是较弱的一种收敛，称为强收敛，要求对每个向量 $f\in\mathcal H$ 都有 $T_nf\to Tf$。最后是弱收敛（另见练习 20），要求对每对向量 $f,g\in\mathcal H$ 都有 $(T_nf,g)\to(Tf,g)$。

   (a) 举例说明弱收敛不蕴含强收敛，强收敛也不蕴含范数收敛。

   (b) 证明对任意有界算子 $T$，都存在一列有限秩有界算子 $\{T_n\}$，使得 $n\to\infty$ 时 $T_n\to T$ 强收敛。

22. 若对所有 $f\in\mathcal H$ 都有 $\|Tf\|=\|f\|$，则称算子 $T$ 是等距算子。

   (a) 证明若 $T$ 是等距算子，则对任意 $f,g\in\mathcal H$ 都有 $(Tf,Tg)=(f,g)$。据此证明 $T^*T=I$。

   (b) 若 $T$ 是等距且满射，则 $T$ 是酉算子，并且 $TT^*=I$。

   (c) 举出一个不是酉算子的等距算子。

   (d) 证明若 $T^*T$ 是酉算子，则 $T$ 是等距算子。

   **提示**：将 $f$ 分别换成 $f\pm g$ 和 $f\pm ig$，利用 $(Tf,Tf)=(f,f)$。

23. 设 $\{T_k\}$ 是 Hilbert 空间 $\mathcal H$ 上一族有界算子，且对所有 $k$ 都有 $\|T_k\|\le1$。再设对所有 $k\ne j$，
$$T_kT_j^*=T_k^*T_j=0.$$
令 $S_N=\sum_{k=-N}^{N}T_k$。证明对每个 $f\in\mathcal H$，当 $N\to\infty$ 时 $S_N(f)$ 收敛。若将极限记为 $T(f)$，证明 $\|T\|\le1$。问题 8* 给出一个推广。**提示**：先考虑仅有有限多个 $T_k$ 非零的情形，并注意各 $T_k$ 的值域两两正交。

24. 设 $\{e_k\}_{k=1}^{\infty}$ 是 Hilbert 空间 $\mathcal H$ 中的标准正交集。若正实数列 $\{c_k\}_{k=1}^{\infty}$ 满足 $\sum_k c_k^2<\infty$，则集合
$$A=\left\{\sum_{k=1}^{\infty}a_ke_k:|a_k|\le c_k\right\}$$
在 $\mathcal H$ 中是紧集。

25. 设有界算子 $T$ 关于基底 $\{\varphi_k\}$ 对角化，即 $T\varphi_k=\lambda_k\varphi_k$。证明 $T$ 紧，当且仅当 $\lambda_k\to0$。**提示**：若 $\lambda_k\to0$，令 $P_n$ 是投影到由 $\varphi_1,\ldots,\varphi_n$ 张成子空间上的正交投影，注意 $\|P_nT-T\|\to0$。（原文仅称 basis，未明确是标准正交基；依提示中的正交投影和本题结论，这里应按标准正交基理解。）

26. 设 $w$ 是 $\mathbb R^d$ 上的可测函数，且几乎处处 $0<w(x)<\infty$；设 $K$ 是 $\mathbb R^{2d}$ 上满足下列条件的可测函数：
$$
\begin{aligned}
\text{(i)}\quad&\int_{\mathbb R^d}|K(x,y)|w(y)\,dy\le Aw(x)&&\text{对几乎处处 }x\in\mathbb R^d,\\
\text{(ii)}\quad&\int_{\mathbb R^d}|K(x,y)|w(x)\,dx\le Aw(y)&&\text{对几乎处处 }y\in\mathbb R^d.
\end{aligned}
$$
证明积分算子
$$T f(x)=\int_{\mathbb R^d}K(x,y)f(y)\,dy,\qquad x\in\mathbb R^d,$$
在 $L^2(\mathbb R^d)$ 上有界，且 $\|T\|\le A$。特别地，若对所有 $x$ 有 $\int|K(x,y)|\,dy\le A$，且对所有 $y$ 有 $\int|K(x,y)|\,dx\le A$，则 $\|T\|\le A$。**提示**：证明若 $f\in L^2(\mathbb R^d)$，则
$$
\int|K(x,y)|\,|f(y)|\,dy\le A^{1/2}w(x)^{1/2}\left[\int|K(x,y)|\,|f(y)|^2w(y)^{-1}\,dy\right]^{1/2}.
$$

27. 证明算子
$$T f(x)=\frac1\pi\int_0^\infty\frac{f(y)}{x+y}\,dy$$
在 $L^2(0,\infty)$ 上有界，且范数 $\|T\|\le1$。**提示**：对适当的 $w$ 使用练习 26。

28. 设 $\mathcal H=L^2(B)$，其中 $B$ 是 $\mathbb R^d$ 中的单位球。设 $K(x,y)$ 是 $B\times B$ 上的可测函数，且对某个 $\alpha>0$ 及 $x,y\in B$，满足 $|K(x,y)|\le A|x-y|^{-d+\alpha}$。定义
$$T f(x)=\int_B K(x,y)f(y)\,dy.$$

   (a) 证明 $T$ 是 $\mathcal H$ 上的有界算子。

   (b) 证明 $T$ 是紧算子。

   (c) 注意到 $T$ 是 Hilbert–Schmidt 算子，当且仅当 $\alpha>d/2$。

   **提示**：对 (b)，考虑与截断核 $K_n(x,y)=K(x,y)$（若 $|x-y|\ge1/n$）及 $K_n(x,y)=0$（否则）对应的算子 $T_n$。证明每个 $T_n$ 都是紧算子，并且 $\|T_n-T\|\to0$。

29. 设 $T$ 是 Hilbert 空间 $\mathcal H$ 上的紧算子，且 $\lambda\ne0$。

    (a) 证明 $\lambda I-T$ 的值域是闭集。更明确地说，证明集合
    $$
    \{g\in\mathcal H:g=(\lambda I-T)f\text{，其中 }f\in\mathcal H\}
    $$
    是闭集。**提示**：设 $g_j\to g$，其中 $g_j=(\lambda I-T)f_j$。令 $V_\lambda$ 表示 $T$ 对应于特征值 $\lambda$ 的特征子空间，即 $\lambda I-T$ 的核。为什么可以假设 $f_j\in V_\lambda^\perp$？在这一假设下证明 $\{f_j\}$ 有界。

   (b) 举例说明当 $\lambda=0$ 时上述结论可能失效。

    (c) 证明 $\lambda I-T$ 的值域为整个 $\mathcal H$，当且仅当 $\overline\lambda I-T^*$ 的零空间是平凡的。

30. 令 $\mathcal H=L^2([−\pi,\pi])$，并将 $[−\pi,\pi]$ 视为单位圆。固定一个有界复数列 $\{\lambda_n\}_{n=-\infty}^{\infty}$，定义算子 $T$ 如下：
$$
Tf(x)\sim\sum_{n=-\infty}^{\infty}\lambda_na_ne^{inx}\quad\text{当}\quad f(x)\sim\sum_{n=-\infty}^{\infty}a_ne^{inx}.
$$
这种算子称为 Fourier 乘子算子，数列 $\{\lambda_n\}$ 称为乘子列。

   (a) 证明 $T$ 是 $\mathcal H$ 上的有界算子，且 $\|T\|=\sup_n|\lambda_n|$。

    (b) 验证 $T$ 与平移可交换：若定义 $\tau_h(x)=f(x-h)$，则
    $$
    T\circ\tau_h=\tau_h\circ T\quad\text{对每个 }h\in\mathbb R.
    $$

   (c) 反过来，证明任何与平移可交换的 $\mathcal H$ 上有界算子 $T$ 都是 Fourier 乘子算子。**提示**：考虑 $T(e^{inx})$。

31. 考虑定义在 $[−\pi,\pi)$ 上的锯齿函数的一种形式<sup>5</sup>，定义为
$$K(x)=i(\operatorname{sgn}(x)\pi-x),$$
并将其以 $2\pi$ 为周期延拓到 $\mathbb R$。设 $f\in L^1([−\pi,\pi])$，并将其以 $2\pi$ 为周期延拓到 $\mathbb R$，定义
$$
\begin{aligned}
Tf(x)&=\frac1{2\pi}\int_{-\pi}^{\pi}K(x-y)f(y)\,dy\\
&=\frac1{2\pi}\int_{-\pi}^{\pi}K(y)f(x-y)\,dy.
\end{aligned}
$$
   (a) 证明 $F(x)=Tf(x)$ 绝对连续；若 $\int_{-\pi}^{\pi}f(y)\,dy=0$，则对几乎处处的 $x$ 有 $F'(x)=if(x)$。

   (b) 证明映射 $f\mapsto Tf$ 在 $L^2([−\pi,\pi])$ 上是紧且对称的。

   (c) 证明 $\varphi(x)\in L^2([−\pi,\pi])$ 是 $T$ 的特征函数，当且仅当 $\varphi(x)$（相差一个常数因子）等于某个 $n\ne0$ 的 $e^{inx}$，对应特征值为 $1/n$；或者 $\varphi(x)=1$，对应特征值为 $0$。

    (d) 由此证明 $\{e^{inx}\}_{n\in\mathbb Z}$ 是 $L^2([−\pi,\pi])$ 的一组标准正交基。注意，第一册第二章练习 8 已证明 $K$ 的 Fourier 级数为
    $$
    K(x)\sim\sum_{n\ne0}\frac{e^{inx}}{n}.
    $$

32. 考虑算子 $T:L^2([0,1])\to L^2([0,1])$，定义为
$$
T(f)(t)=tf(t).
$$

   (a) 证明 $T$ 是有界线性算子且 $T=T^*$，但 $T$ 不是紧算子。

   (b) 然而，证明 $T$ 没有特征向量。

33. 设 $\mathcal H$ 是以 $\{\varphi_k\}_{k=1}^{\infty}$ 为基底的 Hilbert 空间。验证由
$$T(\varphi_k)=\frac1k\varphi_{k+1}$$
定义的算子 $T$ 是紧算子，但没有特征向量。（原文未注明该基底是否为标准正交基；本题结论应在标准正交基假设下理解。）

34. 设 $K$ 是实值对称的 Hilbert–Schmidt 核。如前所见，以 $K$ 为核的算子 $T$ 是紧且对称的。设 $\{\varphi_k(x)\}$ 是一组使 $T$ 对角化的标准正交特征函数组，对应特征值为 $\lambda_k$。证明：

   (a) $\sum_k|\lambda_k|^2<\infty$。

   (b) $K(x,y)\sim\sum_k\lambda_k\varphi_k(x)\varphi_k(y)$ 是 $K$ 关于基 $\{\varphi_k(x)\varphi_k(y)\}$ 的展开。

   (c) 设 $T$ 是紧对称算子。证明 $T$ 是 Hilbert–Schmidt 型，当且仅当 $\sum_n|\lambda_n|^2<\infty$，其中 $\{\lambda_n\}$ 是按重数计的 $T$ 的特征值。

35. 设 $\mathcal H$ 是 Hilbert 空间。证明下列谱定理的变体。

   (a) 若 $T_1,T_2$ 是 $\mathcal H$ 上两个可交换（即 $T_1T_2=T_2T_1$）的线性紧对称算子，证明它们可同时对角化。换言之，存在一组 $\mathcal H$ 的标准正交基，其每个向量都是 $T_1,T_2$ 的特征向量。

   (b) 若线性算子 $T$ 满足 $TT^*=T^*T$，则称其为正规算子。证明若 $T$ 是紧正规算子，则 $T$ 可对角化。**提示**：写成 $T=T_1+iT_2$，其中 $T_1,T_2$ 是可交换的紧对称算子。

   (c) 若 $U$ 是酉算子，且 $U=\lambda I-T$，其中 $T$ 紧，则 $U$ 可对角化。

<sup>5</sup> $\operatorname{sgn}(x)$ 表示符号函数：当 $x$ 为正数或负数时分别取 $1$ 或 $−1$，当 $x=0$ 时取 $0$。



## 8 问题

1. 设 $\mathcal H$ 是无限维 Hilbert 空间。存在一个定义在 $\mathcal H$ 上的线性泛函 $\ell$，它不是有界的（因而也不连续）。**提示**：利用选择公理（或它的某个等价形式）构造 $\mathcal H$ 的一个代数基 $\{e_\alpha\}$；每个 $\mathcal H$ 中的元素都唯一地表示为 $\{e_\alpha\}$ 的有限线性组合。选取一个可数子族 $\{e_n\}_{n=1}^{\infty}$，并定义 $\ell$ 使得对所有 $n\in\mathbb N$，都有 $\ell(e_n)=n\|e_n\|$。

2.* 以下给出一个不可分 Hilbert 空间的例子。考虑 $\mathbb R$ 上的指数函数族 $\{e^{i\lambda x}\}$，其中 $\lambda$ 遍历实数。令 $\mathcal H_0$ 表示这些指数函数的有限线性组合所成的空间。对 $f,g\in\mathcal H_0$，定义内积
$$
(f,g)=\lim_{T\to\infty}\frac1{2T}\int_{-T}^{T}f(x)\overline{g(x)}\,dx.
$$

   (a) 证明上述极限存在，并且若 $f(x)=\sum_{k=1}^{N}a_{\lambda_k}e^{i\lambda_kx}$、$g(x)=\sum_{k=1}^{N}b_{\lambda_k}e^{i\lambda_kx}$，则
   $$(f,g)=\sum_{k=1}^{N}a_{\lambda_k}\overline{b_{\lambda_k}}.$$

   (b) 证明在此内积下 $\mathcal H_0$ 是预 Hilbert 空间。注意，若 $f\in\mathcal H_0$，则 $\|f\|\le\sup_x|f(x)|$，其中 $\|f\|=\langle f,f\rangle^{1/2}$。令 $\mathcal H$ 是 $\mathcal H_0$ 的完备化。由于当 $\lambda\ne\lambda'$ 时 $e^{i\lambda x}$ 与 $e^{i\lambda'x}$ 构成标准正交族，$\mathcal H$ 不可分。

   若连续函数 $F$ 是 $\mathcal H_0$ 中函数在 $\mathbb R$ 上的一致极限，则称 $F$ 为几乎周期函数。这类函数可与完备化 $\mathcal H$ 中的（某些）元素等同。记几乎周期函数空间为 $AP$，则有 $\mathcal H_0\subset AP\subset\mathcal H$。

   (c) 连续函数 $F$ 属于 $AP$，当且仅当对每个 $\epsilon>0$，都能找到长度 $L=L_\epsilon$，使得任意长度为 $L$ 的区间 $I\subset\mathbb R$ 中都存在一个“几乎周期” $\tau$，满足
   $$\sup_x|F(x+\tau)-F(x)|<\epsilon.$$

   (d) 等价地，$F\in AP$ 当且仅当每个平移列 $F(x+h_n)$ 都含有一个一致收敛的子列。

3. 下面是 Fatou 定理的直接推广：若 $u(re^{i\theta})$ 在单位圆盘内调和且有界，则对几乎处处的 $\theta$，极限 $\lim_{r\to1}u(re^{i\theta})$ 存在。**提示**：令 $a_n(r)=\frac1{2\pi}\int_0^{2\pi}u(re^{i\theta})e^{-in\theta}\,d\theta$。则 $a_n''(r)+\frac1r a_n'(r)-\frac{n^2}{r^2}a_n(r)=0$，故当 $n\ne0$ 时 $a_n(r)=A_nr^n+B_nr^{-n}$；由此得到<sup>6</sup> $u(re^{i\theta})=\sum_{n=-\infty}^{\infty}a_nr^{|n|}e^{in\theta}$。然后可以仿照定理 3.3 的证明继续进行。

4.* 本题给出一些几乎处处没有径向极限的函数例子。

   (a) 在单位圆周几乎处处，级数 $\sum_{n=0}^{\infty}z^{2^n}$ 所定义的函数没有径向极限。

   (b) 更一般地，设 $F(z)=\sum_{n=0}^{\infty}a_nz^{2^n}$。若 $\sum|a_n|^2=\infty$，则 $F$ 几乎处处没有径向极限。然而，若 $\sum|a_n|^2<\infty$，则 $F\in H^2(\mathbb D)$；由定理 3.3 的证明可知，此时 $F$ 几乎处处有径向极限。

5.* 设 $F$ 在单位圆盘内全纯，且
$$\sup_{0\le r<1}\frac1{2\pi}\int_{-\pi}^{\pi}\log^+|F(re^{i\theta})|\,d\theta<\infty,$$
其中当 $u\ge1$ 时 $\log^+u=\log u$，当 $u<1$ 时 $\log^+u=0$。证明对几乎处处的 $\theta$，极限 $\lim_{r\to1}F(re^{i\theta})$ 存在。

   例如，只要对某个 $p>0$ 有
   $$\sup_{0\le r<1}\frac1{2\pi}\int_{-\pi}^{\pi}|F(re^{i\theta})|^p\,d\theta<\infty,$$
   上述条件便成立（因为对 $u\ge0$ 有 $e^{pu}\ge pu$）。满足后一条件的函数称为属于 Hardy 空间 $H^p(\mathbb D)$。

6.* 设 $T$ 是紧算子且 $\lambda\ne0$。证明：

   (a) $\lambda I-T$ 是单射，当且仅当 $\overline\lambda I-T^*$ 是单射。

   (b) $\lambda I-T$ 是单射，当且仅当 $\lambda I-T$ 是满射。

   此结果称为 Fredholm 择一定理，通常与练习 29 的结论合用。

7. 证明 $L^2(\mathbb R^d)$ 上的恒等算子不能表示为（绝对）收敛的积分算子。更准确地说，若 $K(x,y)$ 是 $\mathbb R^d\times\mathbb R^d$ 上的可测函数，并且对每个 $f\in L^2(\mathbb R^d)$，积分 $T(f)(x)=\int_{\mathbb R^d}K(x,y)f(y)\,dy$ 对几乎处处的 $x$ 收敛，则存在某个 $f$ 使 $T(f)\ne f$。**提示**：否则可证明对 $\mathbb R^d$ 中任意一对不交球 $B_1,B_2$，都有 $K(x,y)=0$ 对几乎处处的 $(x,y)\in B_1\times B_2$ 成立。

8.* 设 $\{T_k\}$ 是 Hilbert 空间 $\mathcal H$ 上一族有界算子。假设
$$\|T_kT_j^*\|\le a_{k-j},\qquad \|T_k^*T_j\|\le a^*_{k-j},$$
其中 $\{a_n\}$ 是一列正数，且 $\sum_{n=-\infty}^{\infty}a_n=A<\infty$。证明对每个 $f\in\mathcal H$，当 $N\to\infty$ 时 $S_N(f)$ 收敛，其中 $S_N=\sum_{k=-N}^{N}T_k$。此外，$T=\lim_{N\to\infty}S_N$ 满足 $\|T\|\le A$。

9. 接下来讨论一类正则 Sturm–Liouville 算子，其他特例见下列问题。设 $[a,b]$ 是有界区间，$L$ 定义在 $[a,b]$ 上二次连续可微的函数（记为 $f\in C^2([a,b])$）上，且
$$L(f)(x)=\frac{d^2f}{dx^2}-q(x)f(x).$$
函数 $q$ 在 $[a,b]$ 上连续且取实值；为简单起见，假设 $q$ 非负。若 $\varphi\in C^2([a,b])$ 满足边界条件 $\varphi(a)=\varphi(b)=0$，且 $L(\varphi)=\mu\varphi$，则称 $\varphi$ 是 $L$ 的特征函数，对应特征值 $\mu$。证明：

   (a) 特征值 $\mu$ 严格为负，且每个特征值对应的特征子空间是一维的。

   (b) 不同特征值对应的特征向量在 $L^2([a,b])$ 中正交。

   (c) 如下定义 Green 核 $K(x,y)$。取 $\varphi_-(x)$ 为方程 $L(\varphi_-)=0$ 的解，满足 $\varphi_-(a)=0$ 而 $\varphi_-'(a)\ne0$；类似地，取 $\varphi_+(x)$ 为方程 $L(\varphi_+)=0$ 的解，满足 $\varphi_+(b)=0$ 而 $\varphi_+'(b)\ne0$。令 $w=\varphi_+'(x)\varphi_-(x)-\varphi_-'(x)\varphi_+(x)$，这是这两个解的 Wronskian 行列式，并注意 $w$ 是非零常数。置
   $$
   K(x,y)=\begin{cases}
   \dfrac{\varphi_-(x)\varphi_+(y)}{w},&a\le x\le y\le b,\\[4pt]
   \dfrac{\varphi_+(x)\varphi_-(y)}{w},&a\le y\le x\le b.
   \end{cases}
   $$
   考虑由下式定义的算子 $T$：
   $$T(f)(x)=\int_a^bK(x,y)f(y)\,dy.$$
   证明 $T$ 是 Hilbert–Schmidt 算子，因而是紧算子；它也是对称的。此外，只要 $f$ 在 $[a,b]$ 上连续，$Tf$ 就属于 $C^2([a,b])$，且 $L(Tf)=f$。

   (d) 由此可知，$T$ 的每个特征向量（特征值为 $\lambda$）也是 $L$ 的特征向量（特征值为 $\mu=1/\lambda$）。因此，定理 6.2 证明了将 $L$ 的特征向量标准化后所得正交集的完备性。

10.* 设 $L$ 定义在 $C^2([-1,1])$ 上，且
$$L(f)(x)=(1-x^2)\frac{d^2f}{dx^2}-2x\frac{df}{dx}.$$
若 $\varphi_n$ 是第 $n$ 个 Legendre 多项式，定义为
$$\varphi_n(x)=\left(\frac d{dx}\right)^n(1-x^2)^n,\qquad n=0,1,2,\ldots,$$
则 $L\varphi_n=-n(n+1)\varphi_n$。证明将 $\varphi_n$ 标准化后，它们构成 $L^2([-1,1])$ 的一组标准正交基（另见第一册第三章问题 2，其中 $\varphi_n$ 记为 $L_n$）。

11.* Hermite 函数 $h_k(x)$ 由生成恒等式定义：
$$\sum_{k=0}^{\infty}h_k(x)\frac{t^k}{k!}=e^{-(x^2/2-2tx+t^2)}.$$

   (a) 它们满足产生算符与湮灭算符恒等式 $\left(x-\frac d{dx}\right)h_k(x)=h_{k+1}(x)$ 和 $\left(x+\frac d{dx}\right)h_k(x)=h_{k-1}(x)$，其中 $k\ge0$ 且 $h_{-1}(x)=0$。注意 $h_0(x)=e^{-x^2/2}$、$h_1(x)=2xe^{-x^2/2}$，一般地 $h_k(x)=P_k(x)e^{-x^2/2}$，其中 $P_k$ 是 $k$ 次多项式。

   (b) 利用 (a) 可见，$h_k$ 是算子 $L=-d^2/dx^2+x^2$ 的特征向量，满足 $L(h_k)=\lambda_kh_k$，其中 $\lambda_k=2k+1$。这些函数两两正交。由于
   $$\int_{\mathbb R}[h_k(x)]^2\,dx=\pi^{1/2}2^kk!=c_k,$$
   可将其标准化得到标准正交序列 $\{H_k\}$，其中 $H_k=c_k^{-1/2}h_k$。证明该序列在 $L^2(\mathbb R^d)$ 中完备：若对所有 $k$ 都有 $\int_{\mathbb R}fH_k\,dx=0$，则对所有 $t\in\mathbb C$ 都有 $\int_{-\infty}^{\infty}f(x)e^{-x^2/2+2tx}\,dx=0$。

   (c) 设 $K(x,y)=\sum_{k=0}^{\infty}\frac{H_k(x)H_k(y)}{\lambda_k}$，并令 $F(x)=T(f)(x)=\int_{\mathbb R}K(x,y)f(y)\,dy$。则 $T$ 是对称的 Hilbert–Schmidt 算子；若 $f\sim\sum_{k=0}^{\infty}a_kH_k$，则 $F\sim\sum_{k=0}^{\infty}(a_k/\lambda_k)H_k$。

   可以根据 (a)、(b) 证明：只要 $f\in L^2(\mathbb R)$，就不仅有 $F\in L^2(\mathbb R)$，而且 $x^2F(x)\in L^2(\mathbb R)$。此外，可在一个零测集上修改 $F$，使它连续可微、$F'$ 绝对连续且 $F''\in L^2(\mathbb R)$。最后，算子 $T$ 是 $L$ 的逆，具体地，对每个 $f\in L^2(\mathbb R)$，
   $$LT(f)=LF=-F''+x^2F=f.$$
   （另见第一册第五章问题 7*。）

<sup>6</sup> 另见第一册第二章第 5 节。
