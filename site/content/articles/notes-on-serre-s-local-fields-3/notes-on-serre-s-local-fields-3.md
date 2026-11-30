---
title: Notes on Serre's Local Fields 3
date: 2026-06-22T19:29:29.000Z
tags: null
articleId: notes-on-serre-s-local-fields-3
category: mathematics/number-theory/serre-local-fields
order: 3
---

# 第三章 判别式与共轭差积 (Different) 

本章中始终记 $A$ 为 Dedekind 环，$K$ 为其分式域.

> 传统的代数数域 $K/\mathbb{Q}$ 中, $\mathcal{O}_K$ 是自由 $\mathbb{Z}$-模, 假设它一组基是 $e_1,\cdots, e_n$ , 则判别式 $d=\det(\operatorname{Tr}_{K/\mathbb{Q}}(e_ie_j))$ , 素数 $p$ 分歧当且仅当 $p|d$ . 对一般情况, 先考虑有限维 $K$-线性空间 $V$ , 它的 $A$-子模如果有限生成且张成 $V$ 则称为一个格 ( lattice ) , 它在素理想处局部化后自由.
> 
> 第一章第五节中已经定义了对有限长度 $A$-模 $M$ 定义了 $\chi_A(M)$ , $M$ 合成列中出现的素理想乘积. 特别的, $A$ 是PID且 $u:A^n\to A^n$ 是满秩线性映射时, $\chi_A(A^n/u (A^n))=(\det(u))$ . 对任意两个格 $X_1,X_2\subset V$ , 可以通过共同子格定义"相对体积比"$$\chi(X_1,X_2)=\chi(X_1/X_3)\chi(X_2/X_3)^{-1},\quad X_3\subset X_1\cap X_2$$特别的, $\chi(X,uX)=(\det u)$ . 更直观的我们可以考虑最高次外幂, $\chi(X_1,X_2)$ 是 $\bigwedge ^nX_2$ 对 $\bigwedge^n X_1$ 的分式理想商, 通过局部化可以证明这两种定义等价.
> 
> 现在如果 $V$ 上有非退化的双线性形式 $T$ , 则可定义格 $X$ 的判别式为 $\bigwedge ^nX\otimes _A \bigwedge ^nX$ 按行列式映到 $K$ 得到的分式理想, 并且有 $\mathfrak d_{X,T}=\chi(X_T^*,X)$ . 实际上在局部化后自由情形下假设 $e_i$ 是一组基, 考虑转移矩阵 $e_i=\sum_jx_{ij}e_j^*$ , 则 $T(e_i,e_j)=x_{ji}$ , 而此时判别式也是 $\det\left(T(e_i,e_j)\right)$ 生成的主理想, 因此得到两种定义等价. 此外对两个不同的格 $\mathfrak d_{X',T}=\mathfrak d_{X,T}\chi(X,X')^2$ . 
>
> 在 $B$ 有限生成时, 将 $V=L$ , $X=B$ 且 $T(x,y)=\operatorname{Tr}_{L/K}(xy)$ 代入就得到判别式 $\mathfrak{d}_{B/A}$ . 定义差积 $\mathfrak{D}_{B/A}=(B^*)^{-1}=\chi_B(B^*/B)$ , 则由于 $\chi_A=N_{L/K}\circ\chi_B$ 有$$\mathfrak d_{B/A}=\chi_A(B^*/B)=N_{L/K}(\mathfrak D_{B/A})$$此外, 差积一定是 $B$ 中整理想, 从而判别式是 $A$ 中整理想.

> 通过对偶道理和迹的传递性, 可以得到差积的传递性公式$$\mathfrak D_{C/A}=\mathfrak D_{C/B}\mathfrak D_{B/A}$$和 $\mathfrak d_{C/A}=\mathfrak d_{B/A}^{\,n}\,N_{L/K}(\mathfrak d_{C/B})$ .因为 $B$ 有限生成, 对偶和局部化交换 ( $(S^{-1}B)^*\subset S^{-1}B^*$ 依赖fg ), 因此差积和判别式与局部化交换$$S^{-1}\mathfrak D_{B/A}=\mathfrak D_{S^{-1}B/S^{-1}A},\qquad S^{-1}\mathfrak d_{B/A}=\mathfrak d_{S^{-1}B/S^{-1}A}$$此外, 对偶与完备化交换, 加上在第二章中已经得到了 $L\otimes_K\widehat K=\prod_{i\in I}\widehat L_i$ 且 $B\otimes_A\widehat A=\prod_{i\in I}\widehat B_i$ 就有$$\mathfrak{D}_{B/A} \widehat{B}_{\mathfrak{P}}=\mathfrak{D}_{\widehat{B}_{\mathfrak{P}}/\widehat{A}_{\mathfrak{p}}},\qquad {\mathfrak d} \widehat{A}_{\mathfrak{p}}=\prod_{\mathfrak P\mid\mathfrak p}\mathfrak d_{\widehat{B}_{\mathfrak P}/\widehat{A}_{\mathfrak{p}}}$$
> 
> 有这三条性质, 对一般的Dedekind环 $B/A$ , 通过局部化+完备化可以归约到完备DVR扩张情形, 而完备DVR扩张在剩余域可分时又可以典范的分解为非分歧+完全分歧扩张, 再使用传递性就可以分别在非分歧和完全分歧情形中处理判别式和差积. 
> 
> 现在对完备DVR扩张 $B/A$ , 对应剩余域 $l/k$ , $\mathfrak{p}B=\mathfrak{P}^e$ , 此时 $B\cong A^n$ 是自由模, 因此$$\mathfrak{D}_{B/A}=(1)\iff \mathfrak{d}_{B/A}=(1)\iff \det(\operatorname{Tr}(e_ie_j))\in A^{\times }$$即模 $\mathfrak{p}$ 之后 $\bar{d}\ne0$ , 而这又等价于 $\bar{B}$ 是平展 $k$-代数, 此时相当于说 $\bar{B}$ 是域且是 $k$ 的可分扩张, 即 $\mathfrak{P}$ 非分歧. 因此对一般的ddk环 $B/A$ 以及素理想 $\mathfrak{P}|\mathfrak{p}$ ,  $\mathfrak{P}$ 非分歧当且仅当 $\mathfrak{P}$ 不整除 $\mathfrak{D}_{B/A}$ , 取范数得到 $\mathfrak{p}$ 非分歧当且仅当 $\mathfrak{p}$ 不整除 $\mathfrak{d}_{B/A}$ . 
> 
> 同时我们有完备DVR上有限非分歧扩张 $L/K$ 与剩余域的有限可分扩张 $l/k$ 的范畴等价. 回忆第一章命题 15-16 保证了剩余域有限可分扩张 $l_1/k$ 可以提升到DVR的非分歧扩张 $B_1/A$ , 具有 $B_1=A[{X}]/f$ 且 $l_1=k[{X}]/\bar{f}$ 形式, 而且任何有限非分歧扩张都有这一形式. 由此立即得到本质满; 同时对任何有限扩张 $L_2/K$ 使用Hensel引理将 $\bar{f}$ 单根唯一提升到 $f$ 单根, 可以将 $\operatorname{Hom} _k(l_1,l_2)$ 唯一提升至 $\operatorname{Hom} _K(L_1,L_2)$ , 因此全忠实. 此外, 这一对应也保持Galois扩张和Galois群. 特别的, $l/k$ 的最大可分子扩张对应到 $L/K$ 的最大非分歧子扩张, 从而将 $L/K$ 分为非分歧和完全分歧部分.

> 因为非分歧情况下差积平凡, 完全分歧时则有 $B=A[{x}]$ ( Ch1 命题17-18 ), 要计算判别式和差积只需要能计算 $C=A[{x}]$ 的对偶即可. 假设 $x$ 极小多项式 $f$ , 对 $T^i$ 关于 $f$ 的根 ( 考虑的都是 $L/K$ 可分情形 ) 使用拉格朗日插值得到$$T^i=\sum_{k=1}^nx_k^i\frac{f(T)}{f'(x_k)(T-x_k)}$$
>
> 假设 $\frac{f(T)}{T-x}=\sum c_jT^j$ , 则右边等于 $\sum_j \operatorname{Tr}(x^i\cdot \frac{c_j}{f'(x)})T^j$ , 从而 $\frac{c_i}{f'(x)}$ 是 $x^i$ 的对偶基. 而按 $c_i$ 定义递推就能得到 $c_i$ 都是关于 $x$ 的首一多项式, 此时为 $n-i-1$ , 从而对偶模就是 $C^*=\frac{1}{f'(x)}C$ , 因此如果 $C$ 还是整闭包, 则 $\mathfrak{D}_{B/A}=(f'(x))$ . 
>
> 而归约到完全分歧情况后, 第一章命题 17-18 说明此时 $B=A[{\pi}]$ , $\pi$ 是 $B$ 的uniformizer且是某个Eisenstein多项式的根, 此时 $\mathfrak{D}_{B/A}=(f'(\pi))$ , 而按Eisenstein多项式定义 $f'(\pi)=e\pi^{e-1}+b$ , 其中 $w(b)\geqslant e$ , 从而得到自然的下界 ( 取等当且仅当 $w(e)=0$ ) , 再进行类似的估计就得到$$e-1\leqslant w(f'(\pi))\leqslant e-1+w(e)$$
>
> 此外, $C=B$ 成立的一个条件是 $A,B$ 为DVR且剩余域扩张可分 ( 命题12 ), 特别的, $A$ 是完备DVR且剩余域完美时这总成立. 
> 
> 一般情况下 $C=A[{x}]\subset B$ , 导子 $\mathfrak{f}_{C/B}=\{ t\in B:tB\subset C \}=(C:B)$ 衡量 $C$ 到 $B$ 的差距 ( 和 $t\in C$ 时定义了相同的东西 ) , 并且有对偶 $\mathfrak{f}_{C/B}=(B^*:C^*)$ 以及 $(f'(x))=\mathfrak{f}_{C/B}\mathfrak{D}_{B/A}$ . 

> 引入微分模还能得到另一个解释: 如果对每个素理想 $\mathfrak{P}$ 剩余域 $B/\mathfrak{P}$ 都是 $A/\mathfrak{p}$ 的可分扩张, 那么 $\Omega_{A}(B)\cong  B/\mathfrak{D}_{B/A}$ .

## §1. 格

令 $V$ 为 $K$ 上的有限维向量空间。$V$ 的一个**格**（相对于 $A$）是 $V$ 的一个子-$A$-模 $X$，它是有限生成的，并且张成 $V$。如果 $A$ 是PID，这等价于说 $X$ 是秩为 $[V:K]$ 的自由 $A$-模；通过局部化，即将 $A$ 换成 $A_{\mathfrak p}$ 并将 $X$ 换成 $A_{\mathfrak p}X=X_{\mathfrak p}$，通常可以归约到这种情形。

令 $X_1,X_2$ 为 $V$ 的两个格；如果 $X_2\subset X_1$，则 $X_1/X_2$ 是有限长度的模，其不变量 $\chi(X_1/X_2)$ 是 $A$ 的非零理想，这个不变量在第一章 §5 中已经定义。我们希望将这个定义推广，从而为任意一对格定义不变量。

> 注: $\chi$ 定义为, 对有限长度的模 $M$ , 取 $M$ 的合成列$$0=M_0\subset M_1\subset \cdots\subset M_m=M$$其中 $M_i/M_{i-1}\cong A/\mathfrak{p}_i$ , 定义 $\chi_A(M)=\prod \mathfrak{p}_i$ . 对正合列$$0\to M'\to M\to M''\to 0$$有 $\chi_A(M)=\chi_A(M')\chi_A(M'')$ ..

**引理 1**：若 $X_1$、$X_2$ 是 $V$ 的格，则对于任意满足 $X_3\subset X_1\cap X_2$ 的格 $X_3$，分式理想 $\chi(X_1/X_3)\chi(X_2/X_3)^{-1}$ 只依赖于 $X_1$ 与 $X_2$。

**证明**：事实上，令 $X_4=X_1\cap X_2$ . $\chi$ 的乘性给出$$\chi(X_1/X_3)=\chi(X_1/X_4)\chi(X_4/X_3)$$同理$$\chi(X_2/X_3)=\chi(X_2/X_4)\chi(X_4/X_3)$$因此$$\chi(X_1/X_3)\chi(X_2/X_3)^{-1}=\chi(X_1/X_4)\chi(X_2/X_4)^{-1}$$

$\square$

于是，可以对 $X_1$、$X_2$ 定义非零分式理想$$\chi(X_1,X_2)=\chi(X_1/X_3)\chi(X_2/X_3)^{-1},\quad X_3\subset X_1\cap X_2$$根据引理，这一定义与 $X_3$ 的选择无关。

> 注: 这样的 $X_3$ 总存在, 实际上考虑 $X_1$ 的生成元组到 $X_2$ 的生成元组 ( $A$  不一定是PID, 未必是 $A$-基.. ) 的转移矩阵, 存在 $a\in A$ , $aX_1\subset X_2$ ...

**命题 1**：下列公式成立：
1. $\chi(X_1,X_2)\chi(X_2,X_3)\chi(X_3,X_1)=1$
2. $\chi(X_1,X_2)\chi(X_2,X_1)=1$
3. $\chi(X_1,X_2)=\chi(X_1/X_2)$ 若 $X_1\supset X_2$ .

这里的 $1$ 表示 $A$ 的非零分式理想群的单位元，即理想 $A$ .

**证明**：公式 (a) 的证明是：取一个包含在 $X_1\cap X_2\cap X_3$ 中的格 $X$，并将 $\chi(X_i,X_j)$ 写成 $\chi(X_i/X)\chi(X_j/X)^{-1}$ 的形式。公式 (b) , (c) 是平凡的。$\square$

**命题 2**：若 $u$ 是 $V$ 的一个 $K$-自同态，且 $X$ 是 $V$ 的一个格，则
 $\chi(X,uX)=(\det u)$ . 右侧表示由 $\det u$ 生成的主理想。这里 $uX$ 表示 $X$ 在 $u$ 下的像。

**证明**：通过局部化并将 $u$ 乘以一个常数，可以归约到 $X=A^n$ 且 $uX\subset X$ 的情形；在这种情形，命题由第一章 §5 的引理 3 得出。$\square$

> **引理3**：设 $A$ 是PID, $u:A^n\to A^n$ 是线性映射且 $\det(u)\ne 0$ , 则 $\det(u)A=\chi_A(\operatorname{Coker} u)$

> 给 $u$ 乘以可逆矩阵不改变 $\det(u)A$, 同时在同构意义上不改变 $\operatorname{Coker}$ , 所以考虑smith标准型, 不妨设 $u_x$ 对角. 因此只需验证一维情形时等式成立, 这直接来自于 $\chi_A(A/\mathfrak{a})=\mathfrak{a}$ . $\square$ 

这个结果提示了理想 $\chi(X,X')$ 的如下直接定义。令 $n=[V:K]$，并令
 $W=\bigwedge\nolimits^nV$ , 这是一个一维的 $K$-向量空间。对 $V$ 的每个格 $X$，令 $X_W=\bigwedge\nolimits^nX$ , 并将其视为 $W$ 中的一个格。由于 $[W:K]=1$，若 $D,D'$ 是 $W$ 中的两个格，则存在唯一的非零分式理想 $\mathfrak a$ ( 此时 $D,D'$ 是分式理想, $\mathfrak{a}=D'D^{-1}$ ... ) ，使得 $D'=\mathfrak aD$ ( 这个理想称作 $\chi(D,D')$ ) . 对 $D=X_W$、$D'=X'_W$ 应用这一点，所得到的理想正是 $\chi(X,X')$ , 这可以通过局部化并应用命题 2 看出。

## §2. 相对于双线性形式的格判别式

现在假设向量空间 $V$ 配备了一个非退化双线性形式 $T(x,y)$。

令 $n=[V:K]$。已知 $T$ 延拓为外代数 $\bigwedge V$ 上的非退化双线性形式（仍记为 $T$），特别地，它在 $W=\bigwedge\nolimits^nV$ 上给出同样的形式。

> 具体来说$$T(v_1\wedge \cdots\wedge v_r,w_1\wedge \cdots\wedge w_r)=\det(T(v_i,w_j))$$一个动机或许可以在这么考虑: $T$ 非退化相当于给出 $V\to V^*$ 的同构 $v\mapsto T(v,\cdot)$ , 取 $\bigwedge ^r$ 得到 $\bigwedge ^rV\to \bigwedge ^rV^*$ , 为使它定义一个双线性形式, 还需要给出自然的同构 $\bigwedge^r V^*\cong \left( \bigwedge ^r V\right) ^*$. 而我们本来已经有自然的非退化配对映射$$\begin{aligned}
(V^*)^{\otimes r}\times  V^{\otimes r}&\to K\\
(\alpha_1\otimes \cdots\otimes \alpha_r,x_1\otimes \cdots \otimes x_r)&\mapsto \prod \alpha_i(x_i)
\end{aligned}$$想变成关于外积的配对 $\bigwedge ^rV^*\times  \bigwedge ^rV\to K$ , 则额外要求使用 $\sigma$ 作用于 $\wedge \alpha_i$ 或 $\wedge x_j$ 时获得一个 $\mathrm{sgn}(\sigma)$ , 因此关于全部置换作用再求和, 也就是 $\sum_\sigma \operatorname{sgn}(\sigma)\sigma$ 作用, 就得到了行列式...

> 注: 在 $r$ 维的内积空间中, $\det(v_i\cdot w_j)=\det(v_i)\cdot \det(w_j)$ , 对一般情况, $\det(v_i\cdot w_j)$ 也相当于 $w_1\wedge \cdots\wedge w_r$ 向 $v_i$ 所在的 $r$ 维子空间正交投影以后, 有向体积按前式的乘积...

这个形式诱导出同构$$T:W\otimes_KW\longrightarrow K$$令 $X$ 为 $V$ 的一个格，并令 $X_W$ 为它的 $n$ 次外幂，将其视为 $W$ 中的一个格。$X_W\otimes_A X_W$ 在 $T$ 下的像是 $K$ 的一个非零分式理想，称为 $X$ 关于 $T$ 的**判别式**，记为 $\mathfrak d_{X,T}$；在不会引起混淆时简记为 $\mathfrak d_X$。

注：上述定义表明，$\mathfrak d_X$ 作为 $A$-模同构于 $X_W\otimes_A X_W$；因此它的理想类（模去主理想）是一个平方。

**命题 3**：若 $X$ 是以基 $S=\{e_1,\ldots,e_n\}$ 为基的自由 $A$-模，则 $\mathfrak d_{X,T}$ 是由判别式 $D_T(S)$ 生成的主理想（这里的判别式取 Bourbaki《代数》IX 章 §2 中的定义）, 这里 $D_T(S)=\det\left(T(e_i,e_j)\right)$ .

**证明**：事实上，在这种情况下，已知 $X_W$ 是以 $e=e_1\wedge\cdots\wedge e_n$ 为基的自由 $A$-模，并且 $T(e,e)=D_T(S)$ . 因此 $X_W\otimes_A X_W$ 在 $K$ 中的像由 $D_T(S)$ 生成。$\square$

注：至少在局部情形下，也可以把公式 $\mathfrak d_{X,T}=\left(\det(T(e_i,e_j))\right)$ 作为 $\mathfrak d_{X,T}$ 的定义。

**命题 4**：令 $X$ 为 $V$ 的一个格，令 $X_T^*$ 为 $T(x,y)\in A$ 对任意 $x\in X$ 的 $y$ 组成的集合, 则 $X_T^*$ 是 $V$ 的一个格，并且$$\mathfrak d_{X,T}=\chi(X_T^*,X)$$

**证明**：局部化使我们可以归约到 $X$ 以 $\{e_i\}$ 为基的自由情形；此时 $X_T^*$ 以由关系$$T(e_i,e_j^*)=\delta_{ij}$$定义的 $\{e_i^*\}$ 为基。若写成 $e_i=\sum_jx_{ij}e_j^*$ , 则命题 2 表明 $\chi(X_T^*,X)=(\det(x_{ij}))$ ; 另一方面，$T(e_i,e_j)=x_{ji}$，于是得到所需公式。$\square$

下一个命题说明 $\mathfrak d_{X,T}$ 如何随 $X$ 变化。

**命题 5**：若 $X$、$X'$ 是 $V$ 的两个格，则$$\mathfrak d_{X',T}=\mathfrak d_{X,T}\chi(X,X')^2$$

**证明**：令 $\mathfrak a=\chi(X,X')$。我们在 §1 中已经看到，在 $W$ 中有 $X'_W=\mathfrak aX_W$ . 因此，$X'_W\otimes X'_W$ 在同构 $T:W\otimes W\longrightarrow K$ 下的像，等于 $\mathfrak a^2$ 与 $X_W\otimes X_W$ 的像之积。$\square$

**推论**：若 $X'\subset X$，则 $\mathfrak d_{X',T}=\mathfrak d_{X,T}\mathfrak a^2$ , 其中 $\mathfrak a$ 是 $A$ 的一个理想；并且 $\mathfrak a=1$ 当且仅当 $X'=X$。

**证明**：取 $\mathfrak a=\chi(X/X')$ ，显然 $\mathfrak a=1$ 当且仅当 $X'=X$。$\square$

## §3. 可分扩张的判别式与共轭差积 

令 $L$ 为域 $K$ 的有限可分扩张。已知迹同态$$\operatorname{Tr}:L\longrightarrow K$$是满射，从而双线性形式 $\operatorname{Tr}(xy)$ 在 $L$ 上非退化。因此，上一节关于双线性形式的定义与结果都适用于这个形式。特别地，格 $L$ （相对于 $A$）的判别式是有定义的；如果这个格是以 $\{e_i\}$ 为基的自由 $A$-模，那么其判别式是 $\det\left(\operatorname{Tr}(e_ie_j)\right)$ 生成的理想。已知（参见 Bourbaki《代数》V 章 §10 命题 12）$$\det\left(\operatorname{Tr}(e_ie_j)\right)=\left(\det(\sigma(e_i))\right)^2$$其中 $\sigma$ 遍历 $\operatorname{Hom}_K(L,\overline{K})$ .

特别地，这适用于 $A$ 在 $L$ 中的整闭包 $B$，因为第一章命题 8 表明此时 $B$ 是 $L$ 的一个格。相应的判别式记为 $\mathfrak d_{B/A}$ . 在 $A$ 没有可能的歧义时也记为 $\mathfrak d_{L/K}$ .

令 $B^*$ 为所有满足 $\operatorname{Tr}(xy)\in A$ 对所有 $x\in B$ 的 $y\in L$ 所成的集合；$B^*$ 正是上一节中记作 $B_T^*$ 的格。它称为 $B$ 关于 $A$ 的**余差积**（或“逆差积”）。它是 $L$ 的一个子 $B$-模，并且显然是满足 $\operatorname{Tr}(E)\subset A$ 的 $L$ 的最大子 $B$-模 $E$。特别地，由于 $\operatorname{Tr}(B)\subset A$，有 $B\subset B^*$ .

因此，余差积是关于 $B$ 的 $L$ 的一个分式理想；它的逆称为 $B$ 关于 $A$（或扩张 $L/K$）的**差积**，记为 $\mathfrak D_{B/A}$ 或 $\mathfrak D_{L/K}$ . 它是 $B$ 的一个非零理想。下一个命题给出差积与判别式之间的关系。

**命题 6**：$$\mathfrak d_{B/A}=\chi_A(B^*/B)=N_{L/K}(\mathfrak D_{B/A})$$

**证明**：等式 $\mathfrak d_{B/A}=\chi_A(B^*/B)$ 由命题 4 得出。另一方面 $\chi_B(B^*/B)=\mathfrak D_{B/A}$ , 而根据第一章 §5 命题 12， $\chi_A=N_{L/K}\circ\chi_B$ , 这就完成了证明。$\square$

**推论**：判别式 $\mathfrak d_{B/A}$ 包含于 $A$ 中。

注：上一个命题表明差积决定判别式；反过来一般不成立。不过，当 $B$ 的每个素理想上方只有 $A$ 的每个素理想中的一个时，反之也成立；完备化时正是这种情形。

**命题 7**：令 $\mathfrak a$（分别为 $\mathfrak b$）为关于 $A$（分别为 $B$）的 $K$（分别为 $L$）的一个分式理想。以下两个性质等价：
1. $\operatorname{Tr}(\mathfrak b)\subset\mathfrak a$ ;
2. $\mathfrak b\subset\mathfrak a\mathfrak D_{B/A}^{-1}$ . 

**证明**：当 $\mathfrak a=0$ 时，命题是平凡的。当 $\mathfrak a\ne0$ 时，命题由以下等价关系得到：
$$
\begin{aligned}
\operatorname{Tr}(\mathfrak b)\subset\mathfrak a&\Longleftrightarrow\mathfrak a^{-1}\operatorname{Tr}(\mathfrak b)\subset A\Longleftrightarrow
\operatorname{Tr}(\mathfrak a^{-1}\mathfrak b)\subset A \\
&\Longleftrightarrow\mathfrak a^{-1}\mathfrak b\subset B^*=\mathfrak D_{B/A}^{-1}\Longleftrightarrow\mathfrak b\subset\mathfrak a\mathfrak D_{B/A}^{-1}\end{aligned}$$

$\square$

显然，命题 7 中的性质刻画了差积。

## §4. 差积与判别式的初等性质

沿用上一节的记号：$L$ 是 $K$ 的有限可分扩张，$B$ 是 $A$ 在 $L$ 中的整闭包。

### (i) 传递性

**命题 8**：令 $M/L$ 为次数为 $n$ 的有限可分扩张，令 $C$ 为 $A$ 在 $M$ 中的整闭包，则$$\mathfrak D_{C/A}=\mathfrak D_{C/B}\mathfrak D_{B/A}$$且$$\mathfrak d_{C/A}=\mathfrak d_{B/A}^{\,n}\,N_{L/K}(\mathfrak d_{C/B})$$

**证明**：令 $\theta=\operatorname{Tr}_{M/K},\theta'=\operatorname{Tr}_{L/K},\theta''=\operatorname{Tr}_{M/L}$ , 于是
 $\theta=\theta'\circ\theta''$ . 令 $\mathfrak c$ 为关于 $C$ 的 $M$ 的一个分式理想。根据命题 7，有
$$
\begin{aligned}
\mathfrak c\subset\mathfrak D_{C/B}^{-1}
&\Longleftrightarrow \theta''(\mathfrak c)\subset B
\Longleftrightarrow \mathfrak D_{B/A}^{-1}\theta''(\mathfrak c)\subset\mathfrak D_{B/A}^{-1} \Longleftrightarrow
\theta'\left(\mathfrak D_{B/A}^{-1}\theta''(\mathfrak c)\right)\subset A\\
&\Longleftrightarrow
\theta(\mathfrak D_{B/A}^{-1}\mathfrak c)\subset A\Longleftrightarrow
\mathfrak D_{B/A}^{-1}\mathfrak c\subset\mathfrak D_{C/A}^{-1}
\Longleftrightarrow
\mathfrak c\subset\mathfrak D_{B/A}\mathfrak D_{C/A}^{-1}
\end{aligned}
$$

比较这串等价关系的第一项和最后一项，得到 $\mathfrak D_{C/A}^{-1}=\mathfrak D_{B/A}\mathfrak D_{C/B}^{-1}$ , 这就是差积的传递公式。对等式两边取 $M/K$ 的范数，便得到判别式的公式。$\square$

> 这段证明应如此理解: 考虑到 $\mathfrak{D}_{C/A}^{-1}$ 是 image 包含于 $A$ 的最大 $C$-子模, 由于 $\operatorname{Tr}_{M/K}=\operatorname{Tr}_{L/K}\circ \operatorname{Tr}_{M/L}$ , 它是在 $\operatorname{Tr}_{M/L}$ 下 image ( 这个 image 是 $B$-模 ) 包含于 $B$-模 $\mathfrak{D}_{B/A}^{-1}$ 的最大 $C$-子模, 由命题 7 得到结论...

> 事实上记相对对偶模 $\omega_{B/A} := \operatorname{Hom}_A(B, A)$ . 对任意环扩张 $A \to B \to C$ , 只要 $\omega_{B/A}$ 是可逆 $B$-模（或 $C$ 是有限投射 $B$-模, 第一个同构需要这个, 使用命题7的上面证明里命题7也依赖分式理想可逆）, 就有$$\operatorname{Hom}_B(C, B) \otimes_B \operatorname{Hom}_A(B, A) \xrightarrow{\;\sim\;} \operatorname{Hom}_B(C, \operatorname{Hom}_A(B, A)) \xrightarrow{\;\sim\;} \operatorname{Hom}_A(C, A)$$这个同构是映射的复合. 在具体的 $\operatorname{Tr}$ 给出的同构中, $x \in \mathfrak{D}_{C/B}^{-1}$ 对应 $\varphi_x(c) = \theta''(xc)$ , $y \in \mathfrak{D}_{B/A}^{-1}$ 对应 $\psi_y(b) = \theta'(yb)$ , 则复合给出$$(\psi_y \circ \varphi_x)(c) = \theta'\bigl(y \cdot \theta''(xc)\bigr) \stackrel{L\text{-线性}}{=} \theta'\bigl(\theta''(yxc)\bigr) \stackrel{\text{传递性}}{=} \theta(yxc)$$

### (ii) 局部化

**命题 9**：若 $S$ 是 $A$ 的一个乘性子集，则$$S^{-1}\mathfrak D_{B/A}=\mathfrak D_{S^{-1}B/S^{-1}A},\qquad S^{-1}\mathfrak d_{B/A}=\mathfrak d_{S^{-1}B/S^{-1}A}$$

**证明**：考虑公式 $(S^{-1}\mathfrak b)^{-1}=S^{-1}\mathfrak b^{-1}$ ，只需证明 $S^{-1}B^*=(S^{-1}B)^*$ , 从而第一个式子得证, 取范数得到第二个式子 ( 局部化保持分式理想乘积, 从而对 $\mathfrak{p}$ 的分解.. ). 若 $x=s^{-1}y$，其中 $s\in S$、$y\in B^*$，则$$\operatorname{Tr}(x)=s^{-1}\operatorname{Tr}(y)\in S^{-1}A$$由于 $S^{-1}B^*$ 包含 $S^{-1}B$ 且是一个分式理想，这说明 $S^{-1}B^*\subset(S^{-1}B)^*$ .

反过来，令 $b_i$ 为 $B$ 作为 $A$-模的一组生成元，并令 $x\in(S^{-1}B)^*$ . 于是 $\operatorname{Tr}(xb_i)\in S^{-1}A$ , 所以存在 $s$ ,  $\operatorname{Tr}(xb_i)=s^{-1}a_i$ 对全体 $a_i\in A$ ( 因为只有有限多个 $b_i$ ) 。于是 $sx\in B^*$，这证明了反向包含。$\square$

### (iii) 完备化

**命题 10**：令 $\mathfrak P$ 为 $B$ 的一个素理想，令 $\mathfrak p=\mathfrak P\cap A$ , 令 $\widehat{\mathfrak D}_{\mathfrak P}$ 为 $\mathfrak D_{B/A}$ 在完备环 $\widehat B_{\mathfrak P}$ 中生成的理想，则 $\widehat{\mathfrak D}_{\mathfrak P}$ 是环 $\widehat B_{\mathfrak P}$ 关于环 $\widehat A_{\mathfrak p}$ 的差积。

( 换言之，$\mathfrak D_{B/A}$ 中 $\mathfrak P$ 的指数，等于 $\widehat B_{\mathfrak P}$ 关于 $\widehat A_{\mathfrak p}$ 的差积中 $\mathfrak P\widehat B_{\mathfrak P}$ 的指数；即“差积在完备化下保持不变” )

**证明**：应用命题 9，取 $S=A\backslash\mathfrak p$，可以归约到 $A$ 是离散赋值环的情形。记 $\widehat A$（resp. $\widehat K$）为 $A$（resp. $K$）的完备化。类似地，若 $(\mathfrak P_i)_{i\in I}$ 是 $B$ 中位于 $\mathfrak p$ 上方的素理想族，则记 $\widehat B_i$（resp. $\widehat L_i$）为 $B$（resp. $L$）关于由 $\mathfrak P_i$ 定义的赋值的完备化。

首先在 $\widehat K$-代数 $L\otimes_K\widehat K=\widehat L$ 中工作，令 $\widehat B=B\otimes_A\widehat A$ , 它是 $\widehat L$ 的一个 $\widehat A$-格。在 $\widehat L$ 上有由标量扩张从 $L$ 上相应形式得到的非退化双线性形式 $\operatorname{Tr}(xy)$ . 容易证明（例如取一组基），$\widehat B$ 的对偶格 $(\widehat B)^*$ 是由 $B^*=\mathfrak D_{B/A}^{-1}$ 通过标量扩张得到的格。换言之$$(\widehat B)^*=(B^*)^{\wedge}=B^*\otimes_A\widehat A$$

> 注: 可以考虑如此证明: 取 $B$ 的一组 $A$-基 $e_i$ , 那么这组基下 $B=A^n$ 且 $\widehat{B}=\widehat{A}^n$ , 并且 $e_i$ 的对偶基在 $\widehat{B}$ 中仍是 $e_i$ 的对偶基.

另一方面，根据第二章 §2，知道 $L\otimes_K\widehat K=\prod_{i\in I}\widehat L_i，$ 且 $B\otimes_A\widehat A=\prod_{i\in I}\widehat B_i$ , 如果 $\operatorname{Tr}_i$ 表示扩张 $\widehat L_i/\widehat K$ 中的迹，那么 $\widehat L$ 上的双线性形式 $\operatorname{Tr}(xy)$ 是各个 $\widehat L_i$ 上的形式 $\operatorname{Tr}_i(xy)$ 的直和。显然有公式 ( 乘积的 $\operatorname{Tr}$ 为直和, 见 Ch2. §3 推论2 ) $$\left(\prod_{i\in I}X_i\right)^*=\prod_{i\in I}(X_i)^*$$将其应用于 $X_i=\widehat B_i$，得到 $(\widehat B)^*=\prod_{i\in I}(\widehat B_i)^*$ . 换言之，$B$ 关于 $A$ 的余差积在每个 $\widehat L_i$ 中生成 $\widehat B_i$ 关于 $\widehat A$ 的余差积；取逆后，对差积得到同样的结论。$\square$

**推论**：令 $\widehat{\mathfrak d}$ 为 $\widehat A_{\mathfrak p}$ 中由判别式 $\mathfrak d_{B/A}$ 生成的理想，令 $\mathfrak d_{\mathfrak P}$ 为 $\widehat B_{\mathfrak P}$ 关于 $\widehat A_{\mathfrak p}$ 的判别式，则$$\widehat{\mathfrak d}=\prod_{\mathfrak P\mid\mathfrak p}\mathfrak d_{\mathfrak P}$$

这是对命题 10 取范数得到的。

#### 习题

令 $C$ 为 $B$ 的一个子环，包含 $A$，并且与 $B$ 具有相同的分式域。

1. 证明，在 $B$ 的所有包含于 $C$ 中的理想中存在最大的一个，并且它是 $C$-模 $B/C$ 的湮灭子；将其记为 $\mathfrak f_{C/B}$（称为 $B$ 在 $C$ 中的**导子**）。
2. 证明 $\mathfrak f_{C/B}=(B^*:C^*)$ , 即 $\mathfrak f_{C/B}$ 是所有满足 $xC^*\subset B^*$ 的 $x\in L$ 所成的集合。
3. 假设 $C^*$ 作为分式 $C$-理想是可逆的；令 $\mathfrak c$ 为其逆（于是 $\mathfrak cC^*=C$）。由第 2 问推出公式$$\mathfrak f_{C/B}=\mathfrak c\mathfrak D_{B/A}^{-1}$$

> 证明: 第一问只需要 $B/C$ 是一般的交换环扩张. 此时 $\mathfrak{f}_{C/B}=\{ x\in B:x B\subset C \}$ . 关于第二问, 首先 $B,C$ 是 $L$ 的格, 因此 $C^{**}=C$ 且 $B^{**}=B$ ( 局部化之后按PID上有限秩自由模处理 , 或者直接作为有限生成proj模证明 ) , 同时 $\operatorname{Tr}((tu)v) = \operatorname{Tr}(u(tv))$ , 因此乘以 $t$ 的映射自伴随, 所以若 $t$ 给出 $B\to C$ 映射, 则 $t$ 也给出 $C^*\to B^*$ 映射 ; 反之, 若 $t:C^*\to B^*$ , 再取对偶得到 $t:B\to C$ . 由第二问, $\mathfrak{f}_{C/B}$ 是 $\operatorname{Tr}(EC^*B)\subset A$ 的极大子 $B$-模 $E$, 从而立即有 $\mathfrak f_{C/B}=\mathfrak c\mathfrak D_{B/A}^{-1}$ .

> 注: 有些文献中是反过来的, 称为 $C$ 在 $B$ 中的导子..

## §5. 非分歧扩张

沿用 §§3、4 的记号与假设。

**定理 1**：令 $\mathfrak P$ 为 $B$ 的一个素理想，令 $\mathfrak p=\mathfrak P\cap A$ , 则扩张 $L/K$ 在 $\mathfrak P$ 处非分歧（参见第一章 §4）的充要条件是：$\mathfrak P$ 不整除差积 $\mathfrak D_{B/A}$ .

**证明**：由命题 9、10，可以归约到 $A$ 是剩余域为 $k$ 的完备DVR的情形；此时 $B$ 也是DVR。令 $\{x_i\}$ 为 $B$ 在 $A$ 上的一组基，并令 $d=\det\left(\operatorname{Tr}(x_ix_j)\right)$ . 由命题 3，$\mathfrak d_{B/A}$ 是由 $d$ 生成的主理想。因此，$\mathfrak P$ 不整除 $\mathfrak D_{B/A}$ 的充要条件是 $\mathfrak p$ 不整除 $d$，也就是说 $d$ 在 $k$ 中的像 $\overline d$ 非零。

说 $\mathfrak P$ 非分歧，等价于说 $B/\mathfrak pB$ 是一个域（即 $e_{\mathfrak P}=1$），并且这个域是 $k$ 的可分扩张。现在令 $\overline B=B/\mathfrak pB$ , $x_i$ 在 $\overline B$ 中的像构成 $\overline B$ 作为 $k$-向量空间的一组基 ( $B\cong A^n$ , 张量积上 $A/\mathfrak{p}$ ... )，而这组基的判别式为 $\overline d$ . 根据一个已知结果（Bourbaki《代数》IX 章 §2 命题 5 , 见下文）, 条件 $\overline d\ne0$ 等价于说 $\overline B$ 是平展的 $k$-代数 ; 又因为它是局部环 , 这又等价于说它是一个域 , 并且是 $k$ 的可分扩张 . $\square$

上面引用的已知结果为: 

> 引理: 令 $A$ 是域 $k$ 上的有限维交换 $k$-代数, 有 $k$-基 $r_1,\cdots,r_n$ , 以下条件互相等价:
> 1. $A$ 同构于有限个 $k$ 有限可分扩张的乘积
> 2.  $\operatorname{Tr}_{A/k}(xy)$ 非退化, 即 $\operatorname{disc}(r_1,\cdots,r_n)\ne 0$
>
> 此时 $A$ 既约.

> 证明: 按诣零根 $\mathrm{Nil}(A)$ 是否非零分类讨论. 若 $\mathrm{Nil}(A)\ne 0$ , $A$ 中有非平凡幂零元 $x$ , 从而任意 $xy$ 幂零从而 $\operatorname{Tr}(xy)=0$ ( 幂零算子 $T$ 的幂次对应的 $\ker T^n$ 滤链将 $T$ 严格上三角化... ) , 因此 $\operatorname{Tr}$ 退化, 2不成立. 并且此时 1 也显然不成立.
>
> 反过来, 如果 $\mathrm{Nil}(A)=0$ , $A$ 是artin环因此只有有限多个极大理想, 它们的交等于 $0$ , CRT给出同构 $A\cong \prod_i  l_i$ , $l_i$ 都是 $k$ 的有限扩张, $A$ 上的 $\operatorname{Tr}$ 是诸 $l_i$ 上 $\operatorname{Tr}$ 的直和, 而域有限扩张可分当且仅当迹非退化. $\square$

> 注: 事实上这个条件被称为有限平展 $k$-代数. 它还等价于 $A$ 中元素都在 $k$ 上可分 ( 这个比较显然, 因为没有幂零元.. ) 或 $A$ geometrically reduced ( 张量积上任何 $k$ 代数扩张reduced ) , reduced换成半单也同样等价. 如果要求 $A$ 的维数小于 $K$ 的基数, 那么它还等价于 $A=k[x]/(f)$ 对某个可分多项式 $f$.

**推论 1**：令 $\mathfrak p$ 为 $A$ 的一个素理想。则 $L/K$ 在 $\mathfrak p$ 处非分歧的充要条件是：$\mathfrak p$ 不整除判别式 $\mathfrak d_{B/A}$ .

**证明**：这是因为 $\mathfrak d_{B/A}=N_{L/K}(\mathfrak D_{B/A})$ . $\square$

**推论 2**：$B$ 的（或 $A$ 的）几乎所有素理想在扩张 $L/K$ 中都是非分歧的。

下面更仔细地考察非分歧扩张的结构，并限于 $A$ 是完备DVR的情形；记其剩余域为 $k$ . 

**定理 2**：令 $k'/k$ 为有限可分扩张。则存在一个同构意义下唯一的有限非分歧扩张 $K'/K$，其相应的剩余域扩张同构于 $k'/k$ 。并且它是 Galois 扩张，当且仅当 $k'/k$ 是 Galois 扩张。

**证明**：由于 $k'/k$ 有限可分，它由一个本原元 $\xi$ 生成；令 $\varphi$ 为它在 $k$ 上的最小多项式，其次数为 $n=[k':k]$ , 取一个 $\varphi$ 的首一提升 $f\in A[X]$ , 根据第一章命题 15，环 $A'=A[X]/(f)$ 是一个关于 $A$ 非分歧的DVR，并且其剩余域扩张为 $k'/k$。它的分式域 $K'$ 就解决了存在性问题。唯一性断言（其中完备性起着本质作用）由下面更精确的定理得到。

**定理 3**：令 $K'/K$ 为有限非分歧扩张，剩余域扩张为 $k'/k$；令 $K''/K$ 为任意有限扩张，剩余域扩张为 $k''/k$。则从 $K'$ 到 $K''$ 的 $K$-同构的集合，通过约化，与从 $k'$ 到 $k''$ 的 $k$-同构的集合一一对应。

对任意环 $A$，记 $\operatorname{Hom}^{\mathrm{alg}}_A(B,C)$ 为从 $B$ 到 $C$ 的 $A$-代数同态集合。若 $A'$、$A''$ 分别是 $A$ 在 $K'$、$K''$ 中的整闭包，则$$\operatorname{Hom}^{\mathrm{alg}}_K(K',K'')=\operatorname{Hom}^{\mathrm{alg}}_A(A',A'')$$所以只需证明典范同态$$\theta:\operatorname{Hom}^{\mathrm{alg}}_A(A',A'')\longrightarrow\operatorname{Hom}^{\mathrm{alg}}_k(k',k'')$$是双射.

令 $n=[K':K]$。根据第一章命题 16，存在 $x\in A'$，使得 $\{1,x,\ldots,x^{n-1}\}$ 是 $A'$ 作为 $A$-模的一组基；此外，若 $f$ 表示 $x$ 的特征多项式 ( 同时是极小多项式 ) ，则 $f$ 的约化 $\overline f$ 是 $x$ 在 $k'$ 中的像 $\overline x$ 的特征多项式。于是，$\operatorname{Hom}^{\mathrm{alg}}_A(A',A'')$ 中的元素（resp. $\operatorname{Hom}^{\mathrm{alg}}_k(k',k'')$ 中的元素）分别与满足 $f(a'')=0$, $a''\in A''$（resp. 满足 $\overline f(\xi'')=0$, $\xi''\in k''$ ）的元素一一对应；而映射 $\theta$ 正对应于约化 $a''\longmapsto\xi''=\overline{a''}$ . 因此，问题归结为证明：$\overline f$ 在 $k''$ 中的一个根可以唯一提升为 $A''$ 中 $f$ 的一个根。这正是第二章命题 7 的结论（注意，$\overline f$ 的所有根都是单根，因为它在 $k$ 上既不可约又可分）。$\square$

> 简而言之, 可分扩张 $k'/k$ 的本原元 $\bar{\alpha}$ 作为其 $k$ 上极小多项式的单根, 在保持 $K$ 的情况下 ( 由Hensel引理 ) 唯一提升为 $\alpha$ , 使得 $\mathcal{O}_{K'}=\mathcal{O}_K[\alpha]$ , 而 $K''$ 同样可以Hensel...

**推论 1**：令 $k^s$ 为 $k$ 的可分闭包（即在给定的 $k$ 的代数闭包中包含 $k$ 的最大可分扩张），令 $K_{\mathrm{nr}}$ 为与 $k^s$ 的有限子扩张相对应的 $K$ 的非分歧扩张的归纳正向极限。则 $K_{\mathrm{nr}}$ 是 $K$ 上的 Galois 扩张，剩余域为 $k^s$，并且 $\operatorname{Gal}(K_{\mathrm{nr}}/K)=\operatorname{Gal}(k^s/k)$ .

> 注: 有限Galois扩张的自同构也能唯一提升, 从而有限Galois情形下 $\operatorname{Gal} (k'/k)=\operatorname{Gal} (K'/K)$ , 再取 $\varprojlim$ ...

扩张 $K_{\mathrm{nr}}$ 称为 $K$ 的**最大非分歧扩张**。它在同构意义下唯一。例如，如果 $k$ 是有限域，则 $\operatorname{Gal}(k^s/k)$ 同构于 $\mathbb Z$ 关于有限指数子群拓扑的完备化 $\widehat{\mathbb Z}$，而 $\operatorname{Gal}(K_{\mathrm{nr}}/K)$ 也有同样的结论。

**推论 2**：令 $K''/K$ 为有限扩张，剩余域扩张为 $k''/k$。则 $K''/K$ 的在 $K$ 上非分歧的子扩张 $K'/K$，与 $k''/k$ 的可分子扩张 $k'/k$ 一一对应。

**推论 3**：在推论 2 的假设下，存在 $K''/K$ 的一个最大的非分歧子扩张 $K'/K$。它的剩余域扩张 $k'/k$ 是 $k''/k$ 的最大可分子扩张. 并且 $e(K''/K)=e(K''/K')$ , $f(K''/K')=[k'':k']_{\mathrm i}$ , 且 $f(K'/K)=[k':k]_{\mathrm s}$ .

当 $k''/k$ 是可分扩张时，这个推论最常用；此时得到一个中间域 $K'$，使得 $K''/K'$ 是完全分歧的（$f=1$），而 $K'/K$ 是非分歧的。

注：
1. 当 $K$ 与 $k$ 具有相同特征时，$K$ 同构于 $k((T))$（参见第二章 §4）。如果 $k'/k$ 是有限可分扩张，则相应的非分歧扩张为 $K'=k'((T))=k'\otimes_kK$ . 当 $k$ 是特征 $p>0$ 的完美域时，类似地有 $K'=W(k')\otimes_{W(k)}K$ , 其中 $W(k)$ 表示系数在 $k$ 中的 Witt 向量环。
2. 本节的结果可以推广到任意完备局部诺特环；参见 Grothendieck 的研讨班 [29] §1。

## §6. 差积与判别式的计算

沿用 §§3、4 的记号与假设。

**命题 11**：令 $n=[L:K]$，令 $C$ 为包含 $A$ 的 $B$ 的一个子环，并假设 $C$ 作为 $A$-模的一组基由某个元素 $x$ 的幂 $x^i$ , $0\leqslant i\leqslant n-1$ 组成 . 令 $f$ 为 $x$ 的特征多项式。则：
1. $f$ 的系数属于 $A$；
2. $C^*$ 是自由 $A$-模 ( 注意 $C$ 的 $A$-秩等于 $n=[L:K]$ , 因此 $C$ 是 $L$ 的格 ) ，其一组基为 $\frac{x^i}{f'(x)}$ , $0\leq i\leq n-1$ , 其中 $f'(X)$ 表示 $f(X)$ 的导数。

**证明**：$f$ 的系数在 $A$ 上整，并且属于 $K$；由于 $A$ 是整闭的，它们属于 $A$，这证明了第 1 部分。（注意，环 $C$ 同构于环 $B_f=A[X]/(f)$ , 参见第一章 §6。）

第 2 部分的证明要用到下面的结果。

**引理 2（Euler）**：$\operatorname{Tr}\left(\frac{x^i}{f'(x)}\right)=0$ 对 $0\leq i\leq n-2$ , 以及 $\operatorname{Tr}\left(\frac{x^{n-1}}{f'(x)}\right)=1$ .

**证明**：令 $x_k$（$k=1,\ldots,n$）为 $x$ 在 $L$ 的某个适当扩张中的共轭元, 我们需要计算 $\sum_{k=1}^n\frac{x_k^i}{f'(x_k)}$ . 注意恒等式$$\frac1{f(T)}=\sum_{k=1}^n\frac1{f'(x_k)(T-x_k)}\tag{*}$$( 这是将有理函数 $1/f(T)$ 分解为"简单部分" $\frac{a_k}{T-x_k}$ 之和所得的 , 通过待定系数不难得到上式, 具体来说注意到 $f'(x_k)=\prod _{j\ne k}(x_k-x_j)$ , 所以这些系数就来自 $1$ 的拉格朗日插值... ). 若将 $1/f(T)$ 展开为关于 $1/T$ 的幂级数 ( 提出 $1/T^n$ 并按 $\frac{1}{1+x}$ 泰勒展开 ) ，则最低次数项为 $1/T^n$；将这个展开与 (*) 的右端 ( 也展开为 $1/T$ 幂级数 ) 比较，便得到所需公式。$\square$

回到命题 11。只需证明矩阵 $r_{ij}=\operatorname{Tr}\left(\frac{x^{i+j}}{f'(x)}\right)$ 在 $A$ 上可逆 ( 这个矩阵相当于对对偶基取坐标.. ) 。根据引理 2，当 $i+j\leq n-2$ 时 $r_{ij}=0$，当 $i+j=n-1$ 时 $r_{ij}=1$。当 $i+j\geq n$ 时，有$$r_{ij}=\operatorname{Tr}\left(\frac{x^n x^{i+j-n}}{f'(x)}\right)$$由于 $x^n$ 是 $x^i$（$0\leq i<n$）关于 $A$ 的一个线性组合，归纳可知 $r_{ij}\in A$。计算这个反三角矩阵的行列式，得到 $\det(r_{ij})=(-1)^{n(n-1)/2}$ . $\square$

仍保持命题 11 的假设。令 $\mathfrak r$ 为所有满足 $tB\subset C$ 的 $t\in C$ 所成的集合；它既是 $C$ 的理想，也是 $B$ 的理想，称为 $B$ 在 $C$ 中的导子。

**推论 1**：在上述记号与假设下$$\mathfrak r=f'(x)\mathfrak D_{B/A}^{-1}$$

**证明**：实际上前已证明 $C^*=\frac{1}{f'(x)}C$ , 而 ( 因为 $t$ 自伴随 ) $tB\subset C$ 等价于 $tC^*\subset B^*$ 故$$\mathfrak{r}=(B^*:C^*)=(B^*:\frac{1}{f'(x)}C)=f'(x)B^*=f'(x)\mathfrak{D}_{B/A}^{-1}$$
$\square$

**推论 2**：差积 $\mathfrak D_{B/A}$ 整除主理想 $(f'(x))$。这两个理想相等的充要条件是 $B=C$（即 $B=A[x]$ ）。

**证明**：第一个断言由 $(f'(x))=\mathfrak r\mathfrak D_{B/A}$ 得到。同一个公式表明，$\mathfrak D_{B/A}=(f'(x))$ 当且仅当 $\mathfrak r=1$，也就是当且仅当 $B=C$。$\square$

推论 2 使我们能够在 $B$ 具有形式 $A[x]$ 时计算差积 $\mathfrak D_{B/A}$。下面给出一个保证这种情形发生的条件。

**命题 12**：假设 $B$（因而 $A$ 也）是DVR；若记这两个环的剩余域为 $l$、$k$，并假设扩张 $l/k$ 是可分的，则 $B$ 作为 $A$-模有一组由某个元素 $x$ 的幂 $1,x,\ldots,x^{n-1}$ 组成的基。

注: 这个命题特别适用于 $A$ 为剩余域完美的完备DVR的情形。

**证明**：令 $e$ 为 $L/K$ 的分歧指数，令 $f=[l:k]$ , 于是 $n=ef$ . 令 $\pi$ 为 $B$ 的一个一致化元，并令 $x\in B$ 代表扩张 $l/k$ 的一个本原元 $\overline x$。我们需要两个引理。

**引理 3**：乘积 $x^i\pi^j$ , $0\leq i<f$ , $0\leq j<e$ 构成 $B$ 作为 $A$-模的一组基。

**证明**：这些乘积共有 $ef$ 个，因此只需证明它们张成 $B$；只需证明它们的剩余类张成 $B/\mathfrak pB$（其中 $\mathfrak p$ 是 $A$ 的极大理想）。由于 $\mathfrak pB=\pi^eB$ , 并且诸 $x^i$ 模 $\pi$ 下张成 $l$ , 通过和将 $B$ 中元素写成 $\pi$ 的幂级数的过程相同的算法, 可知诸 $x^i\pi^j$ 张成 $B/\pi^e$ . $\square$

**引理 4**：可以通过适当选取, 使得元素 $x$ 满足, 存在一个系数在 $A$ 中、次数为 $f$ 的首一多项式 $R(X)$，满足 $R(x)$ 是 $B$ 的一个一致化元。

**证明**：先选取满足 $\ell=k(x)$ 的 $x$。令 $R$ 为一个系数在 $A$ 中的首一多项式，其约化 $\overline R$ 是 $x$ 的极小多项式。若 $w$ 表示 $B$ 的赋值，则由于 $R(x)$ 在 $\ell$ 中的像为零，有 $w(R(x))\geq1$ . 若等号成立，则 $x$ 已经满足要求；否则 $w(R(x))\geq2$。令 $h$ 为任意赋值为 $1$ 的元素，并应用 Taylor 公式$$R(x+h)=R(x)+hR'(x)+h^2b,\qquad b\in B$$由于 $\ell/k$ 可分，有 $R'(x)\ne0$ , 所以 $R'(x)$ 可逆，而 $hR'(x)$ 的赋值为 $1$；由于 $R(x+h)$ 中的其他项的赋值都至少为 $2$，可知 $w(R(x+h))=1$ , 因此 $x+h$ 就是所求的元素。$\square$

现在可以完成命题 12 的证明。选取引理 4 中的 $x$，并令 $\pi=R(x)$ . 引理 3 表明，乘积 $x^iR(x)^j$, $0\leq i<f$, $0\leq j<e$ 构成 $B$ 的一组基。因此 $B=A[x]$ , 并且由于 $x$ 满足一个次数为 $n$ 的首一方程，幂 $1,x,\ldots,x^{n-1}$ 构成一组基。$\square$

注：命题 12 在仅假设 $A$ 是离散赋值环时不成立；参见习题 3。

**命题 13**：令 $\mathfrak q$ 为 $B$ 的一个非零素理想，令 $\mathfrak P=\mathfrak q\cap A$ , 令 $\overline L_{\mathfrak q}$、$\overline K_{\mathfrak P}$ 为相应的剩余域，并假设剩余域扩张是可分的。则 $\mathfrak q$ 在差积 $\mathfrak D_{B/A}$ 中的指数满足 $v_{\mathfrak q}(\mathfrak D_{B/A})\geq e_{\mathfrak q}-1$ , 其中 $e_{\mathfrak q}$ 表示分歧指数；并且等号成立当且仅当 $e_{\mathfrak q}$ 与剩余域 $\overline K_{\mathfrak P}$ 的特征互素。

**证明**：通过局部化与完备化，可以归约到 $A$、$B$ 都是完备离散赋值环的情形；再利用定理 3 的推论 3，可以进一步假设 $L/K$ 是完全分歧的。若 $\pi$ 是 $B$ 的一致化元，则根据第一章 §6，$\pi$ 满足一个 Eisenstein 方程 $f(\pi)=0$ , 其中$$f(X)=X^e+a_1X^{e-1}+\cdots+a_e,\qquad a_i\in\mathfrak P, e=e_{\mathfrak q}=[L:K]$$此外 $B=A[\pi]$ , 因此可以对命题 11 应用推论 2：差积 $\mathfrak D_{B/A}$ 由 $f'(\pi)$ 生成。现在有
$$
f'(\pi)=e\pi^{e-1}
+\sum_{i=1}^{e-1}(e-i)a_i\pi^{e-i-1}。\tag{*}
$$

令 $w$ 为 $B$ 的赋值，则 $w(\pi)=1$ 且 $w(a_i)\geq e$ , 于是 $f'(\pi)=e\pi^{e-1}+b$ , 其中 $w(b)\geq e$ , 因此 $w(f'(\pi))\geq e-1$ , 并且等号成立当且仅当 $w(e)=0$，即当且仅当 $e$ 与剩余特征互素。$\square$

注：
1. 命题 13 给出了差积指数的一个下界。下面的上界同样有用：$$v_{\mathfrak q}(\mathfrak D_{B/A})\leq e_{\mathfrak q}-1+w(e_{\mathfrak q})$$事实上，如前面一样归约到完全分歧的情形。对所有 $a\in A$，有 $w(a)\equiv0\pmod e$ , 因而当 $(e-i)a_i\ne0$ 时，$$w\left((e-i)a_i\pi^{e-i-1}\right)\equiv-i-1\pmod e$$这表明公式 (*) 中 $f'(\pi)$ 的所有非零项具有互不相同的赋值；甚至它们模 $e$ 也互不相同。因此$$w(f'(\pi))=\inf_{0\leq i<e}w\left((e-i)a_i\pi^{e-i-1}\right)$$取 $i=0$，得到 $w(f'(\pi))\leq e-1+w(e)$ . $\square$
这个局部结果给出了数域判别式的一个上界，它只依赖于次数以及发生分歧的素数。这个上界由 Dedekind 在其关于判别式的论文末尾提出猜想（Werke I, S.351），并由 Hensel 证明（Crelle J. 113 (1894), 61，以及 Gött. Nach. (1897), 247）。
2. 当剩余特征整除 $e_{\mathfrak q}$ 时，差积中 $\mathfrak q$ 的指数不再只由 $e_{\mathfrak q}$ 决定；为了计算它，需要使用“分歧群”（参见下一章 §1 的命题 4）。

### 习题

1. 在命题 12 的假设下，证明：如果 $B=A[x]$，且 $y$ 足够接近 $x$，则 $B=A[y]$ .

> 此时因为足够接近, 首先 $y$ 和 $x$ 在剩余域中的image相同, 其次 $R(y)=R(x+h)=R(x)+h(\cdots)$ 具有相同的赋值, $R(y)$ 也是uniformizer, 直接应用命题 12 相同的论证即可... 当然其实也有一个更直接的证明: 考虑到 $(x+h)^i-x^i\equiv 0 \pmod{\mathfrak{p}}$ , 从而 $1,x,\cdots,x^{n-1}$ 到 $1,y,\cdots,y^{n-1}$ 基变换的矩阵 $M$ 满足 $M\equiv I_n\pmod{\mathfrak{p}}$ , 从而 $\det(M)\in A^{\times }$ , 诸 $y^i$ 也给出 $B$ 的 $A$-基. 
2. 在一般情形下，令 $\mathfrak P$ 为 $B$ 的一个素理想，并假设相应的剩余域扩张可分。证明存在一个 $x\in B$，它生成扩张 $L/K$，并且 $B$ 在 $A[x]$ 中的导子 $\mathfrak r$ 与 $\mathfrak P$ 互素（对 $B$ 与 $A$ 的完备化应用命题 12 及习题 1）。
> $\mathfrak{r}$ 与 $\mathfrak{P}$ 互素相当于说 $\mathfrak{r}\not\subset \mathfrak{P}$ , 存在 $s\in B\backslash \mathfrak{P}$ 使得 $s(B/A[x])=0$ . 此时因为 $sB\subset A[x]$ , 自然有 $K(x)=L$ .
>
> 对 $\mathfrak{P}$ 取完备化, 那么由命题12 $\hat{B}=\hat{A}[\theta]$ , 并且 $\theta$ 是剩余域的本原元. 由上一题存在 $x\in B$ 充分接近 $\theta$ , 即 $x\equiv \theta\pmod{\mathfrak{P}^N}$ , 使得 $\hat{B}=\hat{A}[x]$ . 同时由CRT可以使得对任何其它 $\mathfrak{p}$ 上的素理想 $\mathfrak{P}'$ 有 $x\equiv 0\pmod{\mathfrak{P}'}$ , 因此取 $x$ 在剩余域上的极小多项式的提升 $R\in A[t]$ , 有 $R(x)\in \mathfrak{P}$ 且 $R(x)$ 不属于其它 $\mathfrak{P}'$ ( 模 $\mathfrak{P}'$ 剩余域里 $\bar{x}=0$ ) , 因此 $\mathfrak{P}$ 是唯一 $B$ 中在 $\mathfrak{q}=\mathfrak{P}\cap A[x]$ 上的理想, 从而 $B_{\mathfrak{P}}=B_{\mathfrak{q}}$ , 且 $B_{\mathfrak{P}}$ 是有限生成 $A[x]_{\mathfrak{q}}$-模.
>
> 现在因为 $\hat{B}=\hat{A}[x]$ , 两边分是 $B_{\mathfrak{P}}$ 和 $A[x]_{\mathfrak{q}}$ 的 $\mathfrak{p}$-进完备化 ( $\bar{A}[x]$ 在DVR $\hat{A}$ 上有限从而自由, 因此完备.. ), 完备化不影响商去 $\mathfrak{p}$ 的结果, 从而得到 $B_{\mathfrak{P}}=A[x]_{\mathfrak{q}}+\mathfrak{p}B_{\mathfrak{P}}$ , 由Nakayama引理 $B_{\mathfrak{P}}/A[x]_{\mathfrak{q}}=0$ , 因此 $B_{\mathfrak{P}}=A[x]_{\mathfrak{q}}$ , 因而 $(B/A[x])_{\mathfrak{q}}=0$ , 这个可以推出互素. 

3. 假设 $A$ 是离散赋值环，且 $B$ 是“完全分解”的，即在 $A$ 的素理想 $\mathfrak p$ 上方有 $n=[L:K]$ 个 $B$ 的素理想。证明存在 $x\in B$ 使 $B=A[x]$ 的充要条件是 $n\leq\operatorname{Card}(k)$ , 其中 $k$ 是 $A$ 的剩余域。

> 此时所有 $\mathfrak{p}$ 上素理想 $\mathfrak{P}_i$ 的剩余域都是 $k$ . 由Nakayama只需要证明存在 $x$ 使得 $B/\mathfrak{p}B=k[\bar{x}]$ . 由于完全分解, 由CRT $B/\mathfrak{p}B\cong k^n$ ( 这里 $A/\mathfrak{p}$ 以对角嵌入 $k^n$ ) . 如果 $|k|\geqslant n$ , 现在取 $x$ 使得 $k^n$ 中 $\bar{x}$ 各分量互不相同, 则 $1,x,x^2,\cdots,x^{n-1}$ 线性无关 ( 范德蒙特道理.. ), 从而张成 $k^n$ ; 反过来如果这样的 $x$ 存在, 一组基是 $1,x,x^2,\cdots,x^{n-1}$ ...

## §7. 差积的微分刻画

令 $B$ 为任意交换的 $A$-代数。映射 $(x,y)\longmapsto xy$ 定义了一个同态$$\theta:B\otimes_A B\longrightarrow B$$令 $I$ 为它的核，并置 $\Omega_A(B)=I/I^2=I\otimes_{B\otimes_A B}B$ ; 这给出了一个 $B$-模，称为环 $B$ 的**相对于 $A$ 的微分模**（这个定义归功于 E. Kähler）。若 $dx$ 表示 $x\otimes1-1\otimes x$ 在 $I/I^2$ 中的像，则 $\Omega_A(B)$ 的每个元素都可以写成 $\sum_i y_i\,dx_i$ 形式, 并且有
$$
\begin{aligned}
d(xy)&=x\,dy+y\,dx \\
da&=0\quad \text{if}a\in A
\end{aligned}$$事实上，$\Omega_A(B)$ 对上述性质具有泛性质（参见 [12]，第 13 讲，以及 [46]）。

> 几何上 $\theta:B\otimes_A B\longrightarrow B$ 对应 $\operatorname{Spec} B\to \operatorname{Spec} B\times _A \operatorname{Spec} B$ 对角线嵌入, $\theta$ 就是 ( $B$ 作为函数环 ) 在对角线上的限制, 此时 $dx$ 相当于 $x$ 处的某个无穷小增量的感觉. 譬如说考虑 $\mathbb{A}^1\times \mathbb{A}^1=\mathbb{A}^2$ , $x\otimes 1-1\otimes x$ 被打到 $x-y$ , 且 $f\otimes 1-1\otimes f$ 被打到 $f(x)-f(y)$ , 将 $f(y)$ 关于 $x$ 泰勒展开, 商去 $I^2$ 后就只剩 $dx$ 对应的一次项.

> 此外, $\Omega_A(B)$ 可以定义为 $dx$ 生成的自由模 ( $x$ 取遍 $B$ ) 商去$$d(x+y)=dx+dy,\qquad d(xy)=x\,dy+y\,dx,\qquad da=0$$

**命题 14**：令 $A$ 为分式域为 $K$ 的 Dedekind 环；令 $L$ 为 $K$ 的有限可分扩张，令 $B$ 为 $A$ 在 $L$ 中的整闭包。假设对于 $B$ 的每个素理想 $\mathfrak q$，相应的剩余域扩张都是可分的。则 $B$-模 $\Omega_A(B)$ 可以由一个元素生成，并且它的湮灭子是差积 $\mathfrak D_{B/A}$ .

**证明**：容易证明，若 $A'$ 是任意交换的 $A$-代数，且 $B'=B\otimes_A A'$ , 则 $\Omega_{A'}(B')=\Omega_A(B)\otimes_AA'$ . 因此，微分模与局部化、完备化相容，这使我们可以归约到 $A$ 是完备离散赋值环的情形。由命题 12，此时有 $B=A[{X}]/(f)$ , 其中 $f$ 是首一多项式。若 $x$ 表示 $X$ 在 $B$ 中的像，则可验证（参见 [12]，同上）$\Omega_A(B)$ 由 $dx$ 生成，而 $dx$ 的湮灭子是 $f'(x)$ . 但是根据命题 11 的推论 2，$\mathfrak D_{B/A}$ 是由 $f'(x)$ 生成的主理想。$\square$

注：如果能给出上一个命题的更直接证明，并且研究“$m$ 阶主部” $P_m(B/A)=\left(B\otimes_A B\right)/I^{m+1}$ 将会很有意思。

### 习题

1. 在命题 14 的假设下，证明存在一个元素 $x\in B$，使得 $dx$ 生成 $\Omega_A(B)$。
2. 用微分的语言表述命题 14 与习题 1。
3. 给出一个可分扩张 $L/K$ 的例子，使其剩余域扩张 $\overline L/\overline K$ 是高度为 $1$ 的纯不可分扩张但不是单扩张。证明对于这样的扩张，$\Omega_A(B)$ 不可能由一个元素生成。




