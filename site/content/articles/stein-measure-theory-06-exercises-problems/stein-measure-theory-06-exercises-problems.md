---
title: Real Analysis 第六章 习题与问题
date: 2026-10-20T20:30:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 42
---

# 6 抽象测度与积分理论

### 7 练习

1. 设 $X$ 是一个集合，$\mathcal M$ 是 $X$ 的一个非空子集族。证明：若 $\mathcal M$ 对补集以及两两不交集合的可数并封闭，则 $\mathcal M$ 是一个 $\sigma$-代数。

   **提示**：任意集合的可数并都可以写成两两不交集合的可数并。

2. 设 $(X,\mathcal M,\mu)$ 是测度空间。按如下方式定义该空间的完备化：令 $\overline{\mathcal M}$ 为形如 $E\cup Z$ 的集合全体，其中 $E\in\mathcal M$，且 $Z\subset F$，$F\in\mathcal M$、$\mu(F)=0$。此外，定义 $\overline\mu(E\cup Z)=\mu(E)$。证明：

   (a) $\overline{\mathcal M}$ 是包含 $\mathcal M$ 以及 $\mathcal M$ 中所有零测集的子集的最小 $\sigma$-代数。

   (b) 函数 $\overline\mu$ 是 $\overline{\mathcal M}$ 上的测度，且该测度完备。

   **提示**：为证明 $\overline{\mathcal M}$ 是 $\sigma$-代数，只须验证若 $E_1\in\overline{\mathcal M}$，则 $E_1^c\in\overline{\mathcal M}$。写作 $E_1=E\cup Z$，其中 $Z\subset F$，且 $E,F\in\mathcal M$。于是 $E_1^c=(E\cup F)^c\cup(F-Z)$。

3. 考虑第一章引入的 Lebesgue 外测度 $m_*$。证明：$\mathbb R^d$ 中的集合 $E$ 是 Carathéodory 可测的，当且仅当 $E$ 按第一章的意义是 Lebesgue 可测的。

   **提示**：若 $E$ 是 Lebesgue 可测集，且 $A$ 是任意集合，取一个 $G_\delta$ 集 $G$，使 $A\subset G$ 且 $m_*(A)=m(G)$。反之，若 $E$ 是 Carathéodory 可测集且 $m_*(E)<\infty$，取 $G_\delta$ 集 $G$，使 $E\subset G$ 且 $m_*(E)=m_*(G)$。则 $G-E$ 的外测度为 $0$。

4. 设 $r$ 是 $\mathbb R^d$ 的一个旋转。利用映射 $x\mapsto r(x)$ 保持 Lebesgue 测度这一事实（见第二章问题 4 和第三章练习 26），证明它在带测度 $d\sigma$ 的球面 $S^{d-1}$ 上诱导出一个保测映射。其逆命题见问题 4。

5. 利用极坐标公式证明下列结论。

   (a) 当 $d=2$ 时，$\int_{\mathbb R^d}e^{-\pi|x|^2}\,dx=1$。由此推出该等式对所有 $d$ 都成立。

   (b) $\left(\int_0^\infty e^{-\pi r^2}r^{d-1}\,dr\right)\sigma(S^{d-1})=1$，从而 $\sigma(S^{d-1})=\frac{2\pi^{d/2}}{\Gamma(d/2)}$。

   (c) 若 $B$ 是单位球，则 $v_d=m(B)=\frac{\pi^{d/2}}{\Gamma(d/2+1)}$，因为此量等于 $\left(\int_0^1r^{d-1}\,dr\right)\sigma(S^{d-1})$。（见第二章练习 14。）

6. 对于 $\mathbb R^d$ 中的单位球 $B$，Green 公式的一个版本如下。设函数 $u,v\in C^2(\overline B)$，则
$$\int_B(v\Delta u-u\Delta v)\,dx=\int_{S^{d-1}}\left(v\frac{\partial u}{\partial n}-u\frac{\partial v}{\partial n}\right)d\sigma.$$
这里 $S^{d-1}$ 是单位球面，$d\sigma$ 是第 3.2 节定义的测度；$\partial u/\partial n$、$\partial v/\partial n$ 分别表示 $u,v$ 沿 $S^{d-1}$ 内法向的方向导数。证明上述公式可由上一章引理 4.5 取 $\eta=\eta_\epsilon^+$ 并令 $\epsilon\to0$ 得到。

7. 第五章 (21) 中的平均值性质有一个替代表述：设 $u$ 在 $\Omega$ 中调和，且 $B$ 是闭包包含于 $\Omega$ 的任意球，球心为 $x_0$、半径为 $r$。则
$$u(x_0)=c\int_{S^{d-1}}u(x_0+ry)\,d\sigma(y),\qquad c^{-1}=\sigma(S^{d-1}).$$
反过来，满足此平均值性质的连续函数是调和函数。

   **提示**：可直接由球上的平均值的相应结论（第五章定理 4.27）证明，也可由练习 6 推出。

8. Lebesgue 测度由平移不变性唯一刻画这一事实，可以精确表述如下：若 $\mu$ 是 $\mathbb R^d$ 上平移不变且在紧集上有限的 Borel 测度，则 $\mu$ 是 Lebesgue 测度 $m$ 的常数倍。按下列步骤证明此定理。

   (a) 设 $Q_a$ 是立方体 $\{x:0<x_j\leq a,\ j=1,2,\ldots,d\}$ 的一个平移，边长为 $a$。若令 $\mu(Q_1)=c$，证明对每个整数 $n$，$\mu(Q_{1/n})=cn^{-d}$。

   (b) 因此 $\mu$ 关于 $m$ 绝对连续，且存在局部可积函数 $f$，使得
   $$\mu(E)=\int_Ef\,dx.$$

   (c) 由微分定理（第三章推论 1.7）可知 $f(x)=c$ 几乎处处，因此 $\mu=cm$。

   **提示**：$Q_1$ 可写成 $n^d$ 个 $Q_{1/n}$ 的平移的互不相交并。

9. 令 $C([a,b])$ 表示闭有界区间 $[a,b]$ 上连续函数组成的向量空间。设给定该区间上的 Borel 测度 $\mu$，且 $\mu([a,b])<\infty$。则
$$f\longmapsto\ell(f)=\int_a^bf(x)\,d\mu(x)$$
是 $C([a,b])$ 上的线性泛函，并且 $\ell$ 为正，即当 $f\geq0$ 时 $\ell(f)\geq0$。证明反过来也成立：对 $C([a,b])$ 上上述意义下的任意正线性泛函 $\ell$，存在唯一有限 Borel 测度 $\mu$，使得对所有 $f\in C([a,b])$，$\ell(f)=\int_a^bf\,d\mu$。

   **提示**：设 $a=0$ 且 $u\geq0$。定义 $F(u)=\lim_{\epsilon\to0}\ell(f_\epsilon)$，其中
   $$f_\epsilon(x)=\begin{cases}1,&0\leq x\leq u,\\0,&u+\epsilon\leq x,\end{cases}$$
   而 $f_\epsilon$ 在 $u$ 与 $u+\epsilon$ 之间为线性函数。（见图 3。）则 $F$ 递增且右连续，并且由定理 3.5 可将 $\ell(f)$ 写成 $\int_a^bf(x)\,dF(x)$。

   若将 $[a,b]$ 换成闭的无界区间，结论仍成立；此时假设 $\ell$ 定义在有界支集连续函数上，所得 $\mu$ 在所有有界区间上有限。推广见问题 5。

10. 设 $\nu,\nu_1,\nu_2$ 是 $(X,\mathcal M)$ 上的有符号测度，$\mu$ 是 $\mathcal M$ 上的（正）测度。利用第 4.2 节定义的符号 $\perp$ 和 $\ll$，证明：

   (a) 若 $\nu_1\perp\mu$ 且 $\nu_2\perp\mu$，则 $\nu_1+\nu_2\perp\mu$。

   (b) 若 $\nu_1\ll\mu$ 且 $\nu_2\ll\mu$，则 $\nu_1+\nu_2\ll\mu$。

   (c) 若 $\nu_1\perp\nu_2$，则 $|\nu_1|\perp|\nu_2|$。

   (d) $\nu\ll|\nu|$。

   (e) 若 $\nu\perp\mu$ 且 $\nu\ll\mu$，则 $\nu=0$。

11. 设 $F$ 是 $\mathbb R$ 上的规范化递增函数，并令 $F=F_A+F_C+F_J$ 为第三章练习 24 中的分解；其中 $F_A$ 绝对连续，$F_C$ 连续且 $F_C'=0$ 几乎处处，$F_J$ 是纯跳跃函数。令 $\mu=\mu_A+\mu_C+\mu_J$，其中 $\mu,\mu_A,\mu_C,\mu_J$ 分别为与 $F,F_A,F_C,F_J$ 对应的 Borel 测度。验证：

![练习 9 中的函数 $f_\epsilon$](images/第六章-图3-练习9中的函数fε.png)

图 3：练习 9 中的函数 $f_\epsilon$。

   (i) $\mu_A$ 关于 Lebesgue 测度绝对连续，且对每个 Lebesgue 可测集 $E$，$\mu_A(E)=\int_EF'(x)\,dx$。

   (ii) 因此，若 $F$ 绝对连续，则只要 $f$ 与 $fF'$ 可积，就有 $\int f\,d\mu=\int f\,dF=\int f(x)F'(x)\,dx$。

   (iii) $\mu_C+\mu_J$ 与 Lebesgue 测度互相奇异。

12. 假设将 $\mathbb R^d-\{0\}$ 表示为 $\mathbb R_+\times S^{d-1}$，其中 $\mathbb R_+=\{0<r<\infty\}$。证明 $\mathbb R^d-\{0\}$ 中每个开集都可写成此乘积空间中开矩形的可数并。

   **提示**：考虑如下形式矩形构成的可数集族：
   $$\{r_j<r<r'_k\}\times\{\gamma\in S^{d-1}:|\gamma-\gamma_\ell|<1/n\}.$$
   其中 $r_j,r'_k$ 遍历所有正有理数，$\{\gamma_\ell\}$ 是 $S^{d-1}$ 的可数稠密子集。

13. 对 $j=1,2$，令 $m_j$ 是空间 $\mathbb R^{d_j}$ 上的 Lebesgue 测度。考虑乘积 $\mathbb R^d=\mathbb R^{d_1}\times\mathbb R^{d_2}$，其中 $d=d_1+d_2$，并令 $m$ 为 $\mathbb R^d$ 上的 Lebesgue 测度。证明：按练习 2 的意义，$m$ 是乘积测度 $m_1\times m_2$ 的完备化。

14. 设 $(X_j,\mathcal M_j,\mu_j)$（$1\leq j\leq k$）是有限个测度空间。证明：与第 3 节所讨论的 $k=2$ 情形类似，可以在 $X=X_1\times X_2\times\cdots\times X_k$ 上构造乘积测度 $\mu_1\times\mu_2\times\cdots\times\mu_k$。具体地，对每个形如 $E=E_1\times E_2\times\cdots\times E_k$ 的集合，其中所有 $E_j\in\mathcal M_j$（原文此处误写为 $E_j\subset\mathcal M_j$），定义 $\mu_0(E)=\prod_{j=1}^{k}\mu_j(E_j)$。验证 $\mu_0$ 可延拓为由这类集合的有限不交并组成的代数 $\mathcal A$ 上的前测度，再应用定理 1.5。

15. 在必要假设下，乘积理论可推广到无穷多个因子。考虑测度空间 $(X_j,\mathcal M_j,\mu_j)$，除有限多个 $j$ 外均满足 $\mu_j(X_j)=1$。定义柱集 $E$ 为
$$\{x=(x_j):x_j\in E_j,\ E_j\in\mathcal M_j,\text{ 且除有限多个 }j\text{ 外 }E_j=X_j\}.$$
对这样的集合定义 $\mu_0(E)=\prod_{j=1}^{\infty}\mu_j(E_j)$。若 $\mathcal A$ 是柱集生成的代数，则 $\mu_0$ 可延拓为 $\mathcal A$ 上的前测度，再次应用定理 1.5 即可。

16. 考虑 $d$ 维环面 $\mathbb T^d=\mathbb R^d/\mathbb Z^d$。将其认作 $\mathbb T^1\times\cdots\times\mathbb T^1$（共 $d$ 个因子），并令 $\mu=\mu_1\times\mu_2\times\cdots\times\mu_d$ 为 $\mathbb T^d$ 上的乘积测度，其中 $\mu_j$ 是在圆周 $\mathbb T$ 上识别的 $X_j$ 的 Lebesgue 测度。也就是说，将 $X_j$ 中每个点唯一地表示为 $0<x_j\leq1$ 后，$\mu_j$ 是限制在 $(0,1]$ 上、由 $\mathbb R$ 诱导的 Lebesgue 测度。

   (a) 验证完备化 $\overline\mu$ 是由立方体 $Q=\{x:0<x_j\leq1,\ j=1,\ldots,d\}$ 诱导的 Lebesgue 测度。

   (b) 对 $Q$ 上每个函数 $f$，令 $\widetilde f$ 是它在 $\mathbb R^d$ 上的周期延拓，即对所有 $z\in\mathbb Z^d$，$\widetilde f(x+z)=\widetilde f(x)$。证明 $f$ 在 $\mathbb T^d$ 上可测，当且仅当 $\widetilde f$ 在 $\mathbb R^d$ 上可测；并且 $f$ 在 $\mathbb T^d$ 上连续，当且仅当 $\widetilde f$ 在 $\mathbb R^d$ 上连续。

    (c) 设 $f,g$ 在 $\mathbb T^d$ 上可积。证明定义 $(f*g)(x)=\int_{\mathbb T^d}f(x-y)g(y)\,dy$ 的积分对几乎处处的 $x$ 有限，$f*g$ 在 $\mathbb T^d$ 上可积，并且 $f*g=g*f$。

   (d) 对 $\mathbb T^d$ 上任意可积函数 $f$，用
    $$f\sim\sum_{n\in\mathbb Z^d}a_ne^{2\pi in\cdot x}$$
    表示其 Fourier 系数，即 $a_n=\int_{\mathbb T^d}f(x)e^{-2\pi in\cdot x}\,dx$。证明若 $g$ 也可积，且 $g\sim\sum_{n\in\mathbb Z^d}b_ne^{2\pi in\cdot x}$，则
   $$f*g\sim\sum_{n\in\mathbb Z^d}a_nb_ne^{2\pi in\cdot x}.$$

   (e) 验证 $\{e^{2\pi in\cdot x}\}_{n\in\mathbb Z^d}$ 是 $L^2(\mathbb T^d)$ 的标准正交基。因此 $\|f\|_{L^2(\mathbb T^d)}^2=\sum_{n\in\mathbb Z^d}|a_n|^2$。

   (f) 设 $f$ 是 $\mathbb T^d$ 上任意连续周期函数。证明 $f$ 可由指数函数族 $\{e^{2\pi in\cdot x}\}_{n\in\mathbb Z^d}$ 的有限线性组合一致逼近。

   **提示**：(e) 可由 Fubini 定理归约到 $d=1$。为证明 (f)，令 $g(x)=g_\epsilon(x)$：若所有 $j=1,\ldots,d$ 都满足 $0<x_j\leq\epsilon$，则 $g_\epsilon(x)=\epsilon^{-d}$；否则 $g_\epsilon(x)=0$。当 $\epsilon\to0$ 时，$(f*g_\epsilon)(x)\to f(x)$ 一致成立。然而，$(f*g_\epsilon)(x)=\sum_n a_nb_ne^{2\pi in\cdot x}$，其中 $b_n=\int_{\mathbb T^d}g_\epsilon(x)e^{-2\pi in\cdot x}\,dx$，并且 $\sum_n|a_nb_n|<\infty$。

17. 通过归约到 $d=1$，证明对任意 $\alpha\in\mathbb R^d$，环面 $\mathbb T^d=\mathbb R^d/\mathbb Z^d$ 上的每个“旋转” $x\mapsto x+\alpha$ 都保测。

18. 设 $\tau$ 是测度空间 $(X,\mu)$ 上的保测变换，且 $\mu(X)=1$。回忆，可测集 $E$ 是不变集，是指 $\tau^{-1}(E)$ 与 $E$ 只相差一个零测集。一个更强的要求是 $\tau^{-1}(E)=E$。证明：对每个不变集 $E$，存在集合 $E'$，使得 $E'=\tau^{-1}(E')$，且 $E$ 与 $E'$ 只相差一个零测集。

   **提示**：令 $E'=\limsup_{n\to\infty}\{\tau^{-n}(E)\}=\bigcap_{n=0}^{\infty}\bigl(\bigcup_{k\geq n}\tau^{-k}(E)\bigr)$。

19. 设 $\tau$ 是 $(X,\mu)$ 上的保测变换，且 $\mu(X)=1$。证明：$\tau$ 遍历，当且仅当每当 $\nu$ 关于 $\mu$ 绝对连续且在 $\tau$ 下不变（即对所有可测集 $E$ 都有 $\nu(\tau^{-1}(E))=\nu(E)$）时，$\nu=c\mu$，其中 $c$ 为常数。

20. 设 $\tau$ 是 $(X,\mu)$ 上的保测变换。若对所有可测集 $E,F$，
$$\mu(\tau^{-n}(E)\cap F)\longrightarrow\mu(E)\mu(F)\qquad(n\to\infty),$$
证明只要 $f,g\in L^2(X)$ 且 $(Tf)(x)=f(\tau(x))$，就有 $(T^nf,g)\to(f,1)(1,g)$。因此 $\tau$ 是混合变换。

   **提示**：由线性性，题设蕴含 $f,g$ 为简单函数时的结论。

21. 令 $\mathbb T^d$ 为环面，$\tau:x\mapsto x+\alpha$ 是练习 17 中的映射。证明 $\tau$ 遍历，当且仅当 $\alpha=(\alpha_1,\ldots,\alpha_d)$ 的各分量 $\alpha_1,\ldots,\alpha_d$ 与 $1$ 在有理数域上线性无关。为此证明：

   (a) 若 $\alpha$ 满足上述条件，则对每个连续周期函数 $f$ 以及每个 $x\in\mathbb T^d$，
   $$\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))\longrightarrow\int_{\mathbb T^d}f(x)\,dx\qquad(m\to\infty).$$

   (b) 由此证明此时 $\tau$ 唯一遍历。

   **提示**：使用练习 16(f)。

22. 令 $X=\prod_{i=1}^{\infty}X_i$，其中每个 $(X_i,\mu_i)$ 都与 $(X_1,\mu_1)$ 相同，且 $\mu_1(X_1)=1$；令 $\mu$ 为练习 15 中相应的乘积测度。对 $x=(x_i)\in\prod_{i=1}^{\infty}X_i$，定义移位 $\tau:X\to X$ 为 $\tau((x_1,x_2,\ldots))=(x_2,x_3,\ldots)$。

   (a) 验证 $\tau$ 是保测变换。

   (b) 证明 $\tau$ 是遍历的，方法是证明它混合。

   (c) 注意，一般而言 $\tau$ 不唯一遍历。

   若在双向无穷乘积上定义相应的移位 $\tau$，则它还是保测同构。

   **提示**：(b) 注意，当 $E,F$ 是柱集且 $n$ 充分大时，有 $\mu(\tau^{-n}(E)\cap F)=\mu(E)\mu(F)$。（原文括号排印易读作 $\tau^{-n}(E\cap F)$；结合混合条件及所需的独立性结论，应为 $\tau^{-n}(E)\cap F$。）(c) 例如，固定 $X_1$ 中一点 $x$，则集合 $E=\{(x_i):x_j=x\text{ 对所有 }j\}$ 是不变的。

23. 令 $X=\prod_{i=1}^{\infty}\mathbb Z(2)$，其中每个因子都是二点空间 $\mathbb Z(2)=\{0,1\}$，且 $\mu_1(0)=\mu_1(1)=1/2$；令 $\mu$ 为 $X$ 上的乘积测度。考虑映射 $D:X\to[0,1]$，定义为 $D(\{a_j\})=\sum_{j=1}^{\infty}\frac{a_j}{2^j}$。
则存在可数集 $Z_1\subset X$、$Z_2\subset[0,1]$，使得：

   (a) $D$ 将 $X-Z_1$ 双射到 $[0,1]-Z_2$。

   (b) $X$ 中的集合 $E$ 可测，当且仅当 $D(E)$ 在 $[0,1]$ 中可测；并且 $\mu(E)=m(D(E))$，其中 $m$ 是 $[0,1]$ 上的 Lebesgue 测度。

   (c) $\prod_{i=1}^{\infty}\mathbb Z(2)$ 上的移位映射于是变为第 5.4 节例 (b) 中的倍增映射。

24. 考虑倍增映射的如下推广。对每个整数 $m\geq2$，在 $(0,1]$ 上定义映射 $\tau_m(x)=mx\pmod1$（原文公式将映射记作 $\tau$，以下统一用 $\tau_m$）。

   (a) 验证 $\tau_m$ 关于 Lebesgue 测度保测。

   (b) 证明 $\tau_m$ 是混合的，因而遍历。

   (c) 由此证明几乎每个实数 $x$ 都是以 $m$ 为底的正规数，意义如下。考虑 $x$ 的 $m$ 进制展开
   $$x=\sum_{j=1}^{\infty}\frac{a_j}{m^j},\qquad a_j\text{ 为满足 }0\leq a_j\leq m-1\text{ 的整数}.$$
   若对每个整数 $k$（$0\leq k\leq m-1$），
   $$\frac{\#\{j:a_j=k,\ 1\leq j\leq N\}}{N}\longrightarrow\frac1m\qquad(N\to\infty),$$
   则称 $x$ 正规。注意，这与第一册第四章第 2 节中的等分布结论类似。原文分子上限与分母的字母不一致；这里按频率定义统一记作 $N$。

25. 证明：若把 $T$ 是等距算子的假设替换为 $T$ 是压缩算子，即对所有 $f\in H$ 都有 $\|Tf\|\leq\|f\|$，则均值遍历定理仍成立。

   **提示**：证明 $T$ 是压缩算子当且仅当 $T^*$ 是压缩算子，并使用恒等式 $(f,T^*f)=(Tf,f)$。

26. 存在最大遍历定理的一个 $L^2$ 版本。设 $\tau$ 是 $(X,\mu)$ 上的保测变换，此处不假设 $\mu(X)<\infty$。则
$$f^*(x)=\sup_{m\geq1}\frac1m\sum_{k=0}^{m-1}|f(\tau^k(x))|$$
满足 $\|f^*\|_{L^2(X)}\leq c\|f\|_{L^2(X)}$，只要 $f\in L^2(X)$。证明与第五章问题 6 中所概述的 $\mathbb R^d$ 上极大函数的证明相同。利用这一结果，将逐点遍历定理推广到 $\mu(X)=\infty$ 的情形：

   (a) 证明对每个 $f\in L^2(X)$，当 $m\to\infty$ 时，$\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))$ 对几乎处处的 $x$ 收敛到 $P(f)(x)$；因为此结论对 $L^2(X)$ 的一个稠密子空间成立。

   (b) 证明结论对每个 $f\in L^1(X)$ 都成立，因为结论对稠密子空间 $L^1(X)\cap L^2(X)$ 成立。

27. 我们已见，若 $\|f_n\|_{L^2}\leq1$，则对几乎处处的 $x$，$f_n(x)/n\to0$。但证明把 $L^2$ 范数换为 $L^1$ 范数的类似结论不成立：构造函数列 $\{f_n\}$，其中 $f_n\in L^1(X)$、$\|f_n\|_{L^1}\leq1$，但对几乎处处的 $x$，$\limsup_{n\to\infty}f_n(x)/n=\infty$。

   **提示**：找区间 $I_n\subset[0,1]$，使 $m(I_n)=1/(n\log n)$ 且 $\limsup_{n\to\infty}I_n=[0,1]$。然后取 $f_n(x)=n\log n\,\chi_{I_n}(x)$。

28. 由 Borel–Cantelli 引理可知，若 $\{E_n\}$ 是测度空间 $(X,\mu)$ 中的可测集族且 $\sum_{n=1}^{\infty}\mu(E_n)<\infty$，则 $E=\limsup_{n\to\infty}E_n$ 是零测集。

    反过来，若 $\tau$ 是 $X$ 上的混合保测变换（$\mu(X)=1$），且 $\sum_{n=1}^{\infty}\mu(E_n)=\infty$，则存在整数 $m=m_n$，使得令 $E'_n=\tau^{-m_n}(E_n)$ 后，$\limsup_{n\to\infty}E'_n=X$，只差一个零测集。



### 8 问题

1. 设 $\Phi$ 是 $\mathbb R^d$ 中开集 $O$ 到另一个开集 $O'$ 的 $C^1$ 双射。

   (a) 若 $E$ 是 $O$ 中的可测子集，则 $\Phi(E)$ 也是可测集。

   (b) $m(\Phi(E))=\int_E|\det\Phi'(x)|\,dx$，其中 $\Phi'$ 是 Jacobian 矩阵。

   (c) 只要 $f$ 在 $O'$ 上可积，便有 $\int_{O'}f(y)\,dy=\int_Of(\Phi(x))|\det\Phi'(x)|\,dx$。

   **提示**：证明 (a) 时仿照第一章练习 8。为证 (b)，假设 $E$ 是有界开集，并写成 $E=\bigcup_{j=1}^{\infty}Q_j$，其中立方体 $Q_j$ 的内部互不相交，且直径小于 $\epsilon$。令 $z_k$ 为 $Q_k$ 的中心。若 $x\in Q_k$，则
   $$\Phi(x)=\Phi(z_k)+\Phi'(z_k)(x-z_k)+o(\epsilon),$$
   因此 $\Phi(Q_k)=\Phi(z_k)+\Phi'(z_k)(Q_k-z_k)+o(\epsilon)$，从而 $(1-\eta(\epsilon))\Phi'(z_k)(Q_k-z_k)\subset\Phi(Q_k)-\Phi(z_k)\subset(1+\eta(\epsilon))\Phi'(z_k)(Q_k-z_k)$，其中当 $\epsilon\to0$ 时 $\eta(\epsilon)\to0$。由第二章问题 4 给出的 Lebesgue 测度在线性变换下的性质，
   $$m(\Phi(O))=\sum_km(\Phi(Q_k))=\sum_k|\det(\Phi'(z_k))|m(Q_k)+o(1)\qquad(\epsilon\to0).$$
   注意，当 $f(\Phi(x))=\chi_E(x)$ 时，(b) 就是 (c)。

2. 证明由上一个问题可推出：上半平面 $\mathbb R^2_+=\{z=x+iy:y>0\}$ 上的测度 $d\mu=\frac{dx\,dy}{y^2}$ 在任意分式线性变换 $z\mapsto\frac{az+b}{cz+d}$ 下保持不变，其中 $\begin{pmatrix}a&b\\c&d\end{pmatrix}\in SL_2(\mathbb R)$。

3. 设 $S$ 是 $\mathbb R^d=\mathbb R^{d-1}\times\mathbb R$ 中的一个超曲面，给定为
$$S=\{(x,y)\in\mathbb R^{d-1}\times\mathbb R:y=F(x)\},$$
其中 $F$ 是定义在 $\mathbb R^{d-1}$ 中开集 $\Omega$ 上的 $C^1$ 函数。对每个 $E\subset\Omega$，记 $\widehat E=\{(x,F(x)):x\in E\}$ 为 $S$ 中相应的子集。注意，$S$ 上的 Borel 集可以由 $S$ 上的度量（即欧氏度量在 $S$ 上的限制）定义。因此若 $E$ 是 $\Omega$ 中的 Borel 集，则 $\widehat E$ 是 $S$ 的 Borel 子集。

   (a) 令 $\mu$ 是 $S$ 上的 Borel 测度，定义为
   $$\mu(\widehat E)=\int_E\sqrt{1+|\nabla F|^2}\,dx.$$
   若 $B$ 是 $\Omega$ 中的球，令 $\widehat B_\delta=\{(x,y)\in\mathbb R^d:d((x,y),\widehat B)<\delta\}$。证明
   $$\mu(\widehat B)=\lim_{\delta\to0}\frac1{2\delta}m(\widehat B_\delta),$$
   其中 $m$ 是 $d$ 维 Lebesgue 测度。此结果类似于第三章定理 4.4。

   (b) 可将 (a) 应用于 $\mathbb R^d$ 中单位球面的上半部分。它由 $y=F(x)$ 给出，其中 $F(x)=(1-|x|^2)^{1/2}$，$|x|<1$、$x\in\mathbb R^{d-1}$。证明此时 $d\mu=d\sigma$，其中 $d\sigma$ 是极坐标公式中的球面测度。

   (c) 上述结论允许我们用球坐标写出 $d\sigma$ 的显式公式。例如，取 $d=3$，并写成 $y=\cos\theta$、$x=(x_1,x_2)=(\sin\theta\cos\varphi,\sin\theta\sin\varphi)$，其中 $0\leq\theta<\pi/2$、$0\leq\varphi<2\pi$。于是由 (a)、(b)，面积元 $d\sigma=(1-|x|^2)^{-1/2}dx$。利用问题 1 中的变量替换定理，推出此时 $d\sigma=\sin\theta\,d\theta\,d\varphi$。这可推广到 $d\geq2$ 维，并得到第一册附录第 2.4 节的公式。

4.＊设 $\mu$ 是球面 $S^{d-1}$ 上的 Borel 测度，且对 $\mathbb R^d$ 的每个旋转 $r$ 和 $S^{d-1}$ 的每个 Borel 子集 $E$，都有 $\mu(r(E))=\mu(E)$。若 $\mu(S^{d-1})<\infty$，证明 $\mu$ 是极坐标积分公式中球面测度 $\sigma$ 的常数倍。

   **提示**：证明
   $$\int_{S^{d-1}}Y_k(x)\,d\mu(x)=0$$
   对每个次数 $k\geq1$ 的球谐函数 $Y_k$ 都成立。因此存在常数 $c$，使得
   $$\int_{S^{d-1}}f\,d\mu=c\int_{S^{d-1}}f\,d\sigma$$
   对每个 $S^{d-1}$ 上的连续函数 $f$ 都成立。

5.＊设 $X$ 是度量空间，$\mu$ 是 $X$ 上的 Borel 测度，且每个球 $B$ 都满足 $\mu(B)<\infty$。令 $C_0(X)$ 为连续函数构成的向量空间，其中每个函数都支撑在某个闭球内。则 $\ell(f)=\int_Xf\,d\mu$ 定义了 $C_0(X)$ 上的正线性泛函，即当 $f\geq0$ 时 $\ell(f)\geq0$。反过来，对 $C_0(X)$ 上任意正线性泛函 $\ell$，存在唯一一个在所有球上都有限的 Borel 测度 $\mu$，使得 $\ell(f)=\int f\,d\mu$。

6. 考虑环面 $\mathbb T^d=\mathbb R^d/\mathbb Z^d$ 的自同构 $A$，即保持格子 $\mathbb Z^d$ 的 $\mathbb R^d$ 线性同构。注意，$A$ 可写成一个元素为整数且行列式为 $\pm1$ 的 $d\times d$ 矩阵。定义映射 $\tau:\mathbb T^d\to\mathbb T^d$：$\tau(x)=A(x)$。

   (a) 说明 $\tau$ 是 $\mathbb T^d$ 上的保测同构。

   (b) 证明 $\tau$ 遍历（事实上混合），当且仅当 $A$ 没有形如 $e^{2\pi ip/q}$ 的特征值，其中 $p,q$ 是整数。

   (c) 注意，$\tau$ 永远不是唯一遍历的。

   **提示**：(b) 中的条件等价于对所有正整数 $q$，$A^t$ 的 $q$ 次幂都没有不变向量，其中 $A^t$ 是 $A$ 的转置矩阵。还注意，若 $f(x)=e^{2\pi in\cdot x}$，则 $f(\tau^k(x))=e^{2\pi i(A^t)^k(n)\cdot x}$。

7.＊最大遍历定理有一个类似第三章日出引理及练习 6 的版本。设 $f$ 是实值函数，且 $f^\#(x)=\sup_m\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))$，$E_0=\{x:f^\#(x)>0\}$。则
$$\int_{E_0}f(x)\,d\mu(x)\geq0.$$
因此，将此结论用于 $f(x)-\alpha$，可得当 $f\geq0$ 时，
$$\mu(\{x:f^*(x)>\alpha\})\leq\frac1\alpha\int_{\{f^* >\alpha\}}f(x)\,d\mu(x).$$
特别地，定理 5.3 中的常数 $A$ 可取为 $1$。（原文这两个积分的微分记号写作 $dx$；由于此处是一般测度空间，译文按上下文改为 $d\mu$。）

8. 令 $X=[0,1)$、$\tau(x)=\langle1/x\rangle$（$x\ne0$），且 $\tau(0)=0$。这里 $\langle x\rangle$ 表示 $x$ 的小数部分。取测度 $d\mu=\frac1{\log2}\frac{dx}{1+x}$，显然 $\mu(X)=1$。证明 $\tau$ 是保测变换。

   **提示**：$\sum_{k=1}^{\infty}\frac1{(x+k)(x+k+1)}=\frac1{1+x}$。

9.＊证明上一个问题中的变换 $\tau$ 是遍历的。

10.＊现在说明连分数与变换 $\tau(x)=\langle1/x\rangle$ 之间的联系。连分数
$$a_0+\frac1{a_1+\frac1{a_2+\cdots}},$$
也记作 $[a_0a_1a_2\cdots]$，其中 $a_j$ 为正整数，可赋给每个正实数 $x$，方法如下。从 $x$ 开始，交替进行两种运算：对其模 $1$ 化约，使之落在 $[0,1)$ 中；然后取所得数的倒数。由此得到的整数 $a_j$ 就给出 $x$ 的连分数。

   具体地，写 $x=a_0+r_0$，其中 $a_0=[x]$ 是 $x$ 的整数部分，且 $r_0\in[0,1)$。接着写 $1/r_0=a_1+r_1$，其中 $a_1=[1/r_0]$、$r_1\in[0,1)$；如此继续，得到 $1/r_{n-1}=a_n+r_n$，其中 $a_n=[1/r_{n-1}]$、$r_n\in[0,1)$。若某个 $n$ 有 $r_n=0$，则令所有 $k>n$ 时 $a_k=0$，并称连分数终止。注意，当 $0\leq x<1$ 时，$r_0=x$、$a_1=[1/x]$，且 $r_1=\langle1/x\rangle=\tau(x)$。更一般地，$a_k(x)=[1/\tau^{k-1}(x)]=a_1(\tau^{k-1}(x))$。正实数 $x$ 的连分数有以下性质：

   (a) $x$ 的连分数终止，当且仅当 $x$ 是有理数。

   (b) 若 $x=[a_0a_1\cdots a_n\cdots]$，且 $x_N=[a_0a_1\cdots a_N00\cdots]$，则当 $N\to\infty$ 时 $x_N\to x$。数列 $\{x_N\}$ 本质上给出 $x$ 的最佳有理数逼近。

   (c) 连分数周期，即存在 $N\geq1$，使得对所有充分大的 $k$ 都有 $a_{k+N}=a_k$，当且仅当 $x$ 是次数不超过 $2$ 的有理数域上的代数数。

   (d) 对几乎每个 $x$，当 $n\to\infty$ 时，$(a_1+a_2+\cdots+a_n)/n\to\infty$。特别地，连分数 $[a_0a_1\cdots a_n\cdots]$ 的系数有界的实数集合是零测集。

   **提示**：(d) 应用逐点遍历定理的如下推论：若 $f\geq0$、$\int f\,d\mu=\infty$ 且 $\tau$ 遍历，则对几乎处处的 $x$，当 $m\to\infty$ 时，$\frac1m\sum_{k=0}^{m-1}f(\tau^k(x))\to\infty$。此处取 $f(x)=[1/x]$。
