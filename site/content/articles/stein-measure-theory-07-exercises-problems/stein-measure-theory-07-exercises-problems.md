---
title: Real Analysis 第七章 习题与问题
date: 2026-10-21T00:25:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 52
---

# 7 Hausdorff 测度与分形

### 5 练习（1–12）

1. 证明：若 $\alpha<d$，则测度 $m_\alpha$ 在 $\mathbb R^d$ 上不是 $\sigma$-有限的。

2. 设 $E_1$ 和 $E_2$ 是 $\mathbb R^d$ 的两个紧子集，且 $E_1\cap E_2$ 至多包含一个点。直接由外测度的定义证明：若 $0<\alpha\leq d$，且 $E=E_1\cup E_2$，则
$$m_\alpha^*(E)=m_\alpha^*(E_1)+m_\alpha^*(E_2).$$

   **提示**：设 $E_1\cap E_2=\{x\}$，令 $B_\epsilon$ 为以 $x$ 为球心、直径为 $\epsilon$ 的开球，并令 $E_\epsilon=E\cap B_\epsilon^c$。证明
   $$m_\alpha^*(E_\epsilon)\geq H_\alpha^\epsilon(E)\geq m_\alpha^*(E)-\mu(\epsilon)-\epsilon^\alpha,$$
   其中 $\mu(\epsilon)\to0$。于是 $m_\alpha^*(E_\epsilon)\to m_\alpha^*(E)$。

3. 证明：若 $f:[0,1]\to\mathbb R$ 满足指数 $\gamma>1$ 的 Lipschitz 条件，则 $f$ 是常值函数。

4. 设 $f:[0,1]\to[0,1]\times[0,1]$ 是满射，并且满足 Lipschitz 条件
   $$|f(x)-f(y)|\leq C|x-y|^\gamma.$$
   不使用定理 2.2，直接证明 $\gamma\leq1/2$。

   **提示**：将 $[0,1]$ 分成 $N$ 个等长区间。每个子区间的像包含于一个体积为 $O(N^{-2\gamma})$ 的球中，而这些球的并必须覆盖整个正方形。

5. 设 $f(x)=x^k$ 定义在 $\mathbb R$ 上，其中 $k$ 是正整数，且 $E$ 是 $\mathbb R$ 的 Borel 子集。

   (a) 证明：若对某个 $\alpha$ 有 $m_\alpha(E)=0$，则 $m_\alpha(f(E))=0$。

   (b) 证明 $\dim(E)=\dim f(E)$。

6. 设 $\{E_k\}$ 是 $\mathbb R^d$ 中的 Borel 集列。证明：若对某个 $\alpha$ 及所有 $k$，都有 $\dim E_k\leq\alpha$，则
   $$\dim\bigcup_k E_k\leq\alpha.$$

7. 证明：Cantor 集的 $\log2/\log3$ 维 Hausdorff 测度恰为 $1$。

   **提示**：设用有限个闭区间 $\{I_j\}$ 覆盖 $C$。则存在另一组覆盖区间 $\{I'_\ell\}$，每个区间的长度均为某个 $3^{-k}$，且
   $$\sum_j|I_j|^\alpha\geq\sum_\ell|I'_{\ell}|^\alpha\geq1,$$
   其中 $\alpha=\log2/\log3$。

8. 证明：第一章练习 3 中、每次删去比例为 $\xi$ 的中间开区间所得到的 Cantor 集 $C_\xi$，具有严格 Hausdorff 维数 $\log2/\log(2/(1-\xi))$。

9. 考虑 $\mathbb R^2$ 中的集合 $C_{\xi_1}\times C_{\xi_2}$，其中 $C_\xi$ 如上一题所定义。证明：$C_{\xi_1}\times C_{\xi_2}$ 具有严格 Hausdorff 维数 $\dim(C_{\xi_1})+\dim(C_{\xi_2})$。

10. 构造一个类似 Cantor 集的集合（如第一章练习 4），使它的 Lebesgue 测度为零，但 Hausdorff 维数为 $1$。

   **提示**：选取 $\ell_1,\ell_2,\ldots,\ell_k,\ldots$，使得当 $k\to\infty$ 时，
   $$1-\sum_{j=1}^{k}2^{j-1}\ell_j$$
   以足够缓慢的速度趋于零。

11. 令 $D=D_\mu$ 是 $\mathbb R^2$ 中的 Cantor 尘埃，即 $D=C_\xi\times C_\xi$，其中 $\mu=(1-\xi)/2$。

   (a) 证明：对任意实数 $\lambda$，$C_\xi+\lambda C_\xi$ 与 $D$ 在斜率为 $\lambda=\tan\theta$ 的直线上的投影相似。

   (b) 注意，在 Cantor 集 $C_\xi$ 中，$\xi=1/2$ 是第 4.4 节构造 Besicovitch 集时的临界值。事实上，证明当 $\xi>1/2$ 时，对每个 $\lambda$，$C_\xi+\lambda C_\xi$ 的 Lebesgue 测度都为零。另见下文问题 10。

   **提示**：对 $\alpha=\dim D_\mu$，有 $m_\alpha(C_\xi+\lambda C_\xi)<\infty$。

12. 定义一种初等的一维“测度” $\widetilde m_1$ 如下：
   $$\widetilde m_1(E)=\inf\left\{\sum_{k=1}^{\infty}\operatorname{diam}F_k:E\subset\bigcup_{k=1}^{\infty}F_k\right\}.$$
   这类似于一维外测度 $m_\alpha^*$（$\alpha=1$），但并未对集合 $F_k$ 的直径大小作任何限制。

   设 $I_1$ 和 $I_2$ 是 $\mathbb R^d$（$d\geq2$）中的两个不相交单位线段，且 $I_1=I_2+h$、$|h|<\epsilon$。注意，$\widetilde m_1(I_1)=\widetilde m_1(I_2)=1$，而 $\widetilde m_1(I_1\cup I_2)\leq1+\epsilon$。因此，当 $\epsilon<1$ 时，
   $$\widetilde m_1(I_1\cup I_2)<\widetilde m_1(I_1)+\widetilde m_1(I_2),$$
   从而 $\widetilde m_1$ 不满足可加性。



### 5 练习（13–28）

13. 考虑第 2.1 节定义的 von Koch 曲线 $K_\ell$，其中 $1/4<\ell<1/2$。证明定理 2.7 的对应结论：函数 $t\mapsto K_\ell(t)$ 满足指数为 $\gamma=\log(1/\ell)/\log4$ 的 Lipschitz 条件。此外，证明集合 $K_\ell$ 具有严格 Hausdorff 维数 $\alpha=1/\gamma$。

   **提示**：设 $O$ 是图 14 中阴影所示的开三角形。证明
   $$O\supset S_0(O)\cup S_1(O)\cup S_2(O)\cup S_3(O),$$
   其中 $S_0(x)=\ell x$、$S_1(x)=\rho_\theta(\ell x)+a$、$S_2(x)=\rho_\theta^{-1}(\ell x)+c$、$S_3(x)=\ell x+b$，而 $\rho_\theta$ 是旋转角为 $\theta$ 的旋转。注意，各集合 $S_j(O)$ 两两不交。

   ![练习 13 中的开集 $O$](images/第七章-图14-练习13中的开集.png)

   图 14：练习 13 中的开集 $O$。

14. 证明：若 $\ell<1/2$，则练习 13 中的 von Koch 曲线 $t\mapsto K_\ell(t)$ 是简单曲线。

   **提示**：注意，若 $t=\sum_{j=1}^{\infty}a_j/4^j$，其中 $a_j=0,1,2$ 或 $3$，则
   $$\{K_\ell(t)\}=\bigcap_{j=1}^{\infty}S_{a_j}^\ell\bigl(\cdots S_{a_2}^\ell(S_{a_1}^\ell(\overline O))\cdots\bigr).$$

15. 注意，在练习 13 定义的 von Koch 曲线中取 $\ell=1/2$，得到一条“空间填充”曲线，它填满顶点为 $(0,0)$、$(1,0)$ 和 $(1/2,1/2)$ 的直角三角形。构造的前三个阶段如图 15 所示，各区间按图中标明的顺序描绘。

   ![当 $\ell=1/2$ 时 von Koch 曲线构造的前三阶段](images/第七章-图15-ℓ等于二分之一时vonKoch曲线前三步.png)

   图 15：当 $\ell=1/2$ 时 von Koch 曲线构造的前三阶段。

16. 证明：当 $1/4<\ell\leq1/2$ 时，von Koch 曲线 $t\mapsto K_\ell(t)$ 连续，但处处不可微。

   **提示**：若某个 $t$ 处的 $K_\ell'(t)$ 存在，则
   $$\lim_{n\to\infty}\frac{K_\ell(u_n)-K_\ell(v_n)}{u_n-v_n}$$
   必存在，其中 $u_n\leq t\leq v_n$ 且 $u_n-v_n\to0$。取 $u_n=k/4^n$、$v_n=(k+1)/4^n$。

17. 对 $\mathbb R^d$ 中的紧集 $E$，令 $\#(\epsilon)$ 表示覆盖 $E$ 所需的半径为 $\epsilon$ 的球的最少数目。注意，当 $\epsilon\to0$ 时，总有 $\#(\epsilon)=O(\epsilon^{-d})$；若 $E$ 是有限集，则 $\#(\epsilon)=O(1)$。

   定义 $E$ 的覆盖维数为满足 $\#(\epsilon)=O(\epsilon^{-\beta})$（当 $\epsilon\to0$）的 $\beta$ 的下确界，记为 $\dim_C(E)$。通过证明以下不等式对每个 $\delta>0$ 都成立，证明 $\dim_C(E)=\dim_M(E)$，其中 $\dim_M$ 是第 2.1 节讨论的 Minkowski 维数：

   (i) $m(E_\delta)\leq c\#(\delta)\delta^d$。

   (ii) $\#(\delta)\leq c'm(E_\delta)\delta^{-d}$。

   **提示**：为证明 (ii)，使用第三章引理 1.2，找出一族两两不交、半径为 $\delta/3$ 且以 $E$ 中点为球心的球 $B_1,\ldots,B_N$，使其“三倍扩张” $\widetilde B_1,\ldots,\widetilde B_N$（半径为 $\delta$）覆盖 $E$。于是 $\#(\delta)\leq N$，而
   $$Nm(B_j)=cN\delta^d\leq m(E_\delta),$$
   因为各球 $B_j$ 两两不交且包含于 $E_\delta$。

18. 设 $E$ 是 $\mathbb R^d$ 中的紧集。

   (a) 证明 $\dim(E)\leq\dim_M(E)$，其中 $\dim$ 和 $\dim_M$ 分别表示 Hausdorff 维数和 Minkowski 维数。

   (b) 但是，证明若
   $$E=\{0,1/\log2,1/\log3,\ldots,1/\log n,\ldots\},$$
   则 $\dim_M E=1$，而 $\dim E=0$。

19. 证明：存在一个只依赖于维数 $d$ 的常数 $c_d$，使得对任意紧集 $E$，
   $$m(E_{2\delta})\leq c_dm(E_\delta).$$

   **提示**：考虑以 $f=\chi_{E_\delta}$ 定义的极大函数 $f^*$，并取 $c_d=6^d$。

20. 证明：若 $F$ 是定理 2.12 中的自相似集，则它的 Minkowski 维数与 Hausdorff 维数相同。

   **提示**：每个 $F_k$ 都是 $m^k$ 个半径为 $cr^k$ 的球之并。反过来，若 $\epsilon=r^k$，由引理 2.13 可知每个半径为 $\epsilon$ 的球至多包含第 $k$ 代的 $c'$ 个顶点。因此至少需要 $m^k/c'$ 个这样的球来覆盖 $F$。

21. 从单位区间中删去第二和第四个四分区间（开区间），再在剩下的两个闭区间中重复这一过程，依此类推。令 $F$ 为所得极限集，即
   $$F=\left\{x:x=\sum_{k=1}^{\infty}\frac{a_k}{4^k},\quad a_k=0\text{ 或 }2\right\}.$$
   证明 $0<m_{1/2}(F)<\infty$。

22. 设 $F$ 是定理 2.9 中的自相似集。

   (a) 证明：若 $m\leq1/r^d$，则当 $i\ne j$ 时，$m_d(F_i\cap F_j)=0$。

   (b) 反之，若 $m\geq1/r^d$，证明存在 $i\ne j$ 使得 $F_i\cap F_j\ne\varnothing$。

   (c) 证明：在定理 2.12 的假设下，当 $i\ne j$ 时，
   $$m_\alpha(F_i\cap F_j)=0,$$
   其中 $\alpha=\log m/\log(1/r)$。

23. 设 $S_1,\ldots,S_m$ 是比例为 $r$ 的相似变换，其中 $0<r<1$。对每个集合 $E$，令
   $$\widetilde S(E)=S_1(E)\cup\cdots\cup S_m(E),$$
   并设 $F$ 是满足 $\widetilde S(F)=F$ 的唯一非空紧集。

   (a) 若 $x\in F$，证明点集 $\{\widetilde S^n(x)\}_{n=1}^{\infty}$ 在 $F$ 中稠密。

   (b) 证明 $F$ 具有如下齐性：若 $x_0\in F$，且 $B$ 是以 $x_0$ 为球心的任意开球，则 $F\cap B$ 包含一个与 $F$ 相似的集合。

24. 设 $E$ 是 $\mathbb R^d$ 中满足 $\dim E<1$ 的 Borel 子集。证明 $E$ 完全不连通，即 $E$ 中任意两个不同的点都属于不同的连通分支。

   **提示**：固定 $x,y\in E$，证明 $f(t)=|t-x|$ 满足指数为 $1$ 的 Lipschitz 条件，从而 $\dim f(E)<1$。推出 $f(E)$ 在 $\mathbb R$ 中有稠密补集。取 $r\in\mathbb R\setminus f(E)$，使得 $0<r<f(y)$，并利用
   $$E=\{t\in E:|t-x|<r\}\cup\{t\in E:|t-x|>r\}.$$

25. 设 $F(t)$ 是 $\mathbb R$ 上任意非负可测函数，且 $\gamma\in S^{d-1}$。证明存在 $\mathbb R^d$ 中的可测集 $E$，使得对所有 $t$，
   $$F(t)=m_{d-1}(E\cap P_{t,\gamma}).$$

26. 当 $d\geq4$ 时，定理 4.1 可以如下加强。定义 $C^{k,\alpha}$ 为满足以下条件的函数 $F(t)$ 类：$F$ 属于 $C^k$，且 $F^{(k)}(t)$ 满足指数为 $\alpha$ 的 Lipschitz 条件。

   若 $E$ 是有限测度集，则对几乎每个 $\gamma\in S^{d-1}$，函数 $m(E\cap P_{t,\gamma})$ 属于 $C^{k,\alpha}$。当 $d\geq3$ 为奇数时，$k=(d-3)/2$、$\alpha<1/2$；当 $d\geq4$ 为偶数时，$k=(d-4)/2$、$\alpha<1$。

27. 证明：若从定理 4.5 不等式 (2) 右端删去 $\|f\|_{L^2(\mathbb R^d)}$，则所得变式不成立。

   **提示**：考虑 $R^*(f_\epsilon)$，其中
   $$f_\epsilon(x)=(|x|+\epsilon)^{-d+\delta}\quad (|x|\leq1),$$
   $\delta$ 固定且 $0<\delta<1$，并令 $\epsilon\to0$。

28. 构造一个紧集 $E\subset\mathbb R^d$（$d\geq3$），使得 $m_d(E)=0$，但 $E$ 包含任意单位线段在 $\mathbb R^d$ 中的平移。（由 $d=2$ 的情形很容易得到这类集合的具体例子；然而，在所有此类集合中，最小 Hausdorff 维数的确定仍是一个公开问题。）



### 6 问题

1. 完成下述两个集合 $U$ 和 $V$ 的构造，使得
   $$\dim U=\dim V=0,\qquad\dim(U\times V)\geq1.$$
   给定整数区间列 $I_1,\ldots,I_n,\ldots$，满足：

   * 每个 $I_j$ 都是由连续正整数组成的有限区间，即对每个 $j$，
     $$I_j=\{n\in\mathbb N:A_j\leq n\leq B_j\},$$
     其中 $A_j,B_j$ 给定。

   * 对每个 $j$，$I_{j+1}$ 位于 $I_j$ 右侧，即 $A_{j+1}>B_j$。

   令 $U\subset[0,1]$ 由所有满足如下条件的 $x$ 组成：将 $x$ 写成二进制形式 $x=.a_1a_2\cdots a_n\cdots$ 后，只要 $n\in\bigcup_j I_j$，就有 $a_n=0$。还假设 $A_j$ 和 $B_j$（当 $j\to\infty$）以充分快的速度趋于无穷，例如 $B_j/A_j\to\infty$ 且 $A_{j+1}/B_j\to\infty$。

   令 $J_j$ 为整数的补区间，即
   $$J_j=\{n\in\mathbb N:B_j<n<A_{j+1}\}.$$
   再令 $V\subset[0,1]$ 由所有形如 $x=.a_1a_2\cdots a_n\cdots$ 且当 $n\in\bigcup_jJ_j$ 时 $a_n=0$ 的 $x$ 组成。证明 $U$ 和 $V$ 具有所要求的性质。

2.* 等直径不等式如下：若 $E$ 是 $\mathbb R^d$ 中的有界子集，且
   $$\operatorname{diam}E=\sup\{|x-y|:x,y\in E\},$$
   则
   $$m(E)\leq v_d\left(\frac{\operatorname{diam}E}{2}\right)^d,$$
   其中 $v_d$ 表示 $\mathbb R^d$ 中单位球的体积。换言之，在直径给定的集合中，球的体积最大。显然，只须对 $\overline E$ 而非 $E$ 证明此不等式，因此可以假设 $E$ 是紧集。

   (a) 证明当 $E$ 关于原点对称时不等式成立，也就是说，只要 $x\in E$，就有 $-x\in E$。

   一般情形可通过一种称为 Steiner 对称化的技术化归到对称情形。设 $e$ 是 $\mathbb R^d$ 中的单位向量，$P$ 是垂直于 $e$ 的超平面。集合 $E$ 关于方向 $e$ 的 Steiner 对称化定义为
   $$S(E,e)=\left\{x+te:x\in P,\ |t|\leq\frac12L(E;e;x)\right\},$$
   其中
   $$L(E;e;x)=m(\{t\in\mathbb R:x+t\cdot e\in E\}),$$
   而 $m$ 表示 Lebesgue 测度。注意，$x+te\in S(E,e)$ 当且仅当 $x-te\in S(E,e)$。

   (b) 证明 $S(E,e)$ 是 $\mathbb R^d$ 中的有界可测子集，并且
   $$m(S(E,e))=m(E).$$

   **提示**：使用 Fubini 定理。

   (c) 证明 $\operatorname{diam}S(E,e)\leq\operatorname{diam}E$。

   (d) 若 $\rho$ 是使 $E$ 和 $P$ 均保持不变的旋转，证明
   $$\rho S(E,e)=S(E,e).$$

   (e) 最后，考虑 $\mathbb R^d$ 的标准基 $\{e_1,\ldots,e_d\}$。令 $E_0=E$、$E_1=S(E_0,e_1)$、$E_2=S(E_1,e_2)$，依此类推。利用 $E_d$ 关于原点对称这一事实，证明等直径不等式。

   (f) 利用等直径不等式证明：对 $\mathbb R^d$ 中的任意 Borel 集 $E$，
   $$m(E)=\frac{v_d}{2^d}m_d(E).$$

3. 设 $S$ 是一个相似变换。

   (a) 证明 $S$ 将线段映为线段。

   (b) 设 $L_1$ 和 $L_2$ 是夹角为 $\alpha$ 的两条线段。证明 $S(L_1)$ 和 $S(L_2)$ 所成的角为 $\alpha$ 或 $-\alpha$。

   (c) 证明每个相似变换都是平移、旋转（可能不保向）和伸缩的复合。

4.* 下述内容给出 Cantor–Lebesgue 函数构造的推广。

   设 $F$ 是定理 2.9 中由 $m$ 个相似变换 $S_1,S_2,\ldots,S_m$ 定义的紧集，它们的比例为 $0<r<1$。证明存在唯一一个支集包含于 $F$ 的 Borel 测度 $\mu$，满足 $\mu(F)=1$，并且对任意 Borel 集 $E$，
   $$\mu(E)=\frac1m\sum_{j=1}^{m}\mu(S_j^{-1}(E)).$$
   当 $F$ 是 Cantor 集时，Cantor–Lebesgue 函数为 $\mu([0,x])$。

5. 证明 Hausdorff 定理：$\mathbb R^d$ 中任意紧子集 $K$ 都是 Cantor 集 $C$ 的连续像。

   **提示**：用半径为 $1$ 的 $2^{n_1}$ 个开球覆盖 $K$（其中 $n_1$ 适当选取），记为 $B_1,\ldots,B_\ell$，允许重复。令 $K_{j_1}=K\cap\overline B_{j_1}$，并用半径为 $1/2$ 的 $2^{n_2}$ 个球覆盖每个 $K_{j_1}$，从而得到紧集 $K_{j_1,j_2}$，依此类推。将 $t\in C$ 写成三进制展开，并将其映到由适当的 $j_1,j_2,\ldots$ 确定的紧集交
   $$K_{j_1}\cap K_{j_1,j_2}\cap\cdots$$
   中的唯一一点。为证明连续性，注意 Cantor 集中两个点越接近，它们的三进制展开在越多的前项上一致。

6. 若对每个 $\epsilon>0$ 都存在 $\delta>0$，使得只要紧集 $K\subset\mathbb R^d$ 中的 $x,y$ 满足 $|x-y|<\delta$，就存在 $K$ 中一条连接 $x$ 与 $y$ 的连续曲线 $\gamma$，且 $\gamma\subset B_\epsilon(x)$、$\gamma\subset B_\epsilon(y)$，则称紧集 $K$ 是一致局部连通的。

   利用上一题可证明：紧集 $K\subset\mathbb R^d$ 是单位区间 $[0,1]$ 的连续像，当且仅当 $K$ 一致局部连通。

7. 表述并证明定理 3.5 的一个推广：除去适当的零测集后，$\mathbb R$ 中的单位区间与 $\mathbb R^d$ 中的单位立方体之间存在保测同构。

8.* 平面中存在一条简单的连续曲线，其二维测度为正。

9. 设 $E$ 是 $\mathbb R^{d-1}$ 中的紧集。证明
   $$\dim(E\times I)=\dim(E)+1,$$
   其中 $I$ 是 $\mathbb R$ 中的单位区间。

10.* 设 $C_\xi$ 是练习 8 和 11 中的 Cantor 集。证明：若 $\xi<1/2$，则对几乎处处的 $\lambda$，$C_\xi+\lambda C_\xi$ 的 Lebesgue 测度为正。
