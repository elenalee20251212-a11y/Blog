---
title: notes-on-combinatorial-species
date: 2026-12-21
category: miscellaneous/inbox/unclassified
---

> 本文主要内容是 combintorial species , 某种虽然没什么用 ( 没有什么非它不可的问题 ) 但是可以极大化简生成函数相关技术, 减少 ad hoc 边界情况和分类讨论的神奇语言

## 经典生成函数

在初等组合里，我们算计数通常分两套工具：
- 算**标号对象**（比如标号图、集合划分、置换），用**指数生成函数（EGF）**：$F(z) = \sum_{n \ge 0} a_n \frac{z^n}{n!}$；
- 算**无标号对象**（忽略顶点标号、只看同构类，比如无标号图、整数分拆），用**普通生成函数（OGF）**：$\widetilde{F}(z) = \sum_{n \ge 0} \tilde{a}_n z^n$。

具体来说OGF和EGF的乘法分别满足$$
\begin{aligned}
\widetilde{A}\widetilde{B} &=\sum_{n=0}^\infty \left(  \sum_{k=0}^{n} a_k b_{n-k} \right) x^n\\
AB&=\sum_{n=0}^\infty \left( \sum_{k=0}^{n} \binom{n}{k} a_k b_{n-k} \right) \frac{x^n}{n!}
\end{aligned}
$$

要把一个大小为 $k$ 的结构 $\alpha$ 和一个大小为 $n-k$ 的结构 $\beta$ 拼成一个大小为 $n$ 的组合结构, 如果这个组合结构中的 $n$ 个元素是无序的, 则选定 $\alpha$ 和 $\beta$ 后只有唯一一种拼接方式, 次数总数为 $\sum_{k=0}^{n} a_k b_{n-k}$ ; 反过来如果这个结构有标号集合 $\{1, 2, \dots, n\}$ , 在拼接时, 必须先从这 $n$ 个标号中挑出 $k$ 个分配给 $\alpha$ , 剩下的 $n-k$ 个分配给 $\beta$ , 则此时还需乘以 $\binom{n}{k}$ .

对 EGF , 它的复合 $F\circ G$ 含义是先把 $[n]$ 分块, 每个块内分别独立使用 $G$ 的组合结构, 块间使用 $F$ 的组合结构. 如果要把 $k$ 个分别有标号的连通分支无序组装成一个整体, 由于此时处理的是有标号对象, 这些连通分支天然可区分, 从而除以 $k!$ 可以消除分支间的排列顺序，得到 $\frac{G(x)^k}{k!}$ , 再给它乘以 $F$ 中 $\frac{x^k}{k!}$ 系数就得到 $F\circ G$ .

比如说对孤立单点集, 它的 EGF 是 $x$ , 因此把一般集合划分为一块的方案数 EGF 是所有 $\frac{x^k}{k!}$ 求和, 也就是 $e^x$ , 它的 $\frac{x^n}{n!}$ 系数正是 $1$ .

> 注意对 OGF 无法这么做, 因为没有一般的方法对无序情况下相同的连通分支去重计数.

**例 1.1** ( 错排计数 ) ：考虑 $n$ 元错排 ( 无不动点的置换 ) 计数. 一个 $n$ 元置换可以唯一分解为不动点集合与其余元素上的错排 , 而置换的 EGF 是 $\sum n! \frac{x^n}{n!}=\frac{1}{1-x}$ , 因此错排的 EGF 满足 $D(x)=\frac{e^{-x}}{1-x}$ , 展开乘积$$\left(\sum_{i=0}^{\infty}\frac{(-1)^i}{i!}x^i\right)\left(\sum_{j=0}^{\infty}x^j\right)=\sum_{n=0}^{\infty}\left(\sum_{i=0}^{n}\frac{(-1)^i}{i!}\right)x^n$$就得到经典的错排公式 $D_n=n!\sum_{i=0}^{n}\frac{(-1)^i}{i!}$ .

从上述复合公式的角度考虑也可以得到上式: 错排由长度 $k\geqslant 2$ 的循环拼成, 而 $\geqslant 2$ 循环的 EGF 为 $-\ln(1-x)-x$ , 因此错排的 EGF 是 $e^{-\ln(1-x)-x}=\frac{e^{-x}}{1-x}$ .

**例 1.2** ( 第二类斯特林数和贝尔数 ) ：回忆第二类斯特林数 $S(n,k)$ 是将将 $\{1, \dots, n\}$ 划分为 $k$ 个非空无序子集的方案数. 将一个集合划分为一个非空块的EGF是 $\sum_{i=1}^\infty \frac{x^i}{i!}=e^x-1$ , 从而 $S(n,k)$ 的 EGF 是 $\frac{(e^x-1)^k}{k!}$ , 除以 $k!$ 是因为不同块间是无序的.

将 $[n]$ 划分为任意多非空块的方案数则是贝尔数 $B_n$ , 直接考虑指数公式得到EGF $e^{e^x-1}$ , 提取系数 $B_n$：

$$
\begin{aligned}
B(x)&=e^{-1}e^{e^x}=\frac1e\sum_{k=0}^{\infty}\frac{(e^x)^k}{k!}\\
&=\frac1e\sum_{k=0}^{\infty}\frac1{k!}\sum_{n=0}^{\infty}\frac{(kx)^n}{n!}\\
&=\sum_{n=0}^{\infty}\frac{x^n}{n!}\left(\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}\right).
\end{aligned}
$$

得到 Dobinski 公式：$$B_n=\frac1e\sum_{k=0}^{\infty}\frac{k^n}{k!}$$

传统讲法里，你会不断碰到两个很别扭的问题：
1. **为什么 EGF 的乘法、复合、求导总能“碰巧”对应组合结构的拼接、分块套娃、标出顶点？** 每次都要重新手算二项式系数 $\binom{n}{k}$ 或分块系数；
2. **标号计数和无标号计数是彻底割裂的**——尤其是到了**复合**（先分块、每块装一个 $G$-结构、再在块的集合上装一个 $F$-结构）时，EGF 满足 $(F\circ G)(z) = F(G(z))$，但无标号的 OGF **完全不满足** $\widetilde{F\circ G}(z) = \widetilde{F}(\widetilde{G}(z))$！  
   最直白的反例就是集合划分 $\mathrm{Par}$：把底集分成若干非空块（每块是个无结构集合 $E_+$），块之间无序（外层也是集合 $E$）。标号时 $\mathrm{Par}(z) = e^{e^z - 1}$ 完美成立；但如果对无标号级数硬套 $\widetilde{E}(\widetilde{E_+}(z))$（其中 $\widetilde{E}(z) = \frac{1}{1-z}$，$\widetilde{E_+}(z) = \frac{z}{1-z}$），算出来的是 $\frac{1-z}{1-2z} = 1 + z + 2z^2 + 4z^3 + \cdots$——这是**有序合成** $\widetilde{\mathrm{Comp}}(z)$，而不是**无序整数分拆** $\widetilde{\mathrm{Par}}(z) = \prod_{k \ge 1} \frac{1}{1-z^k}$！

**Joyal（1981）的破局之举**：不要直接在“数列/幂级数”的阴影里摸索，而是把**组合结构本身**形式化为一等数学对象（**combinatorial species**），把对称群的重标作用一并装进去，然后找到一个同时统摄标号与无标号计数的“母级数”！

## combinatorial species

一般的来说, 我们使用函子刻画具有"同时性"的整体规则, 而"组合的"结构就可以使用如下概念刻画 : 一个 **combinatorial species** 就是一个函子$$F : \mathrm{FinSet}^{\times} \longrightarrow \mathrm{FinSet}^{\times}$$其中 $\mathrm{FinSet}^\times$ 是“有限集 + 双射”构成的范畴 , 一个组合结构就是一个 species 的自然同构类. 

> 如果不知道函子是什么, 可以直接理解为把有限集 $U$ 打到另一个有限集 $F[U]$ , 同时 $F$ 保持 $U$ 上置换群的作用, 也就是对两个 $U$ 的置换 $\sigma,\tau$ , $F[\sigma\tau]=F[\sigma]F[\tau]$ .

对底集 $[n] = \{1, \dots, n\}$，自同构群 $\mathsf{S}_n = \operatorname{Aut}([n])$ 通过 $F[\sigma]$ 自然作用在 $F[n]$ 上。于是传统组合的两套生成函数变成了**同一个对象的两种读取方式**：
- **标号计数（EGF）**：直接数集合大小 $|F[n]|$，打包成 $F(z) = \sum_{n \ge 0} |F[n]| \frac{z^n}{n!}$；
- **无标号计数（IGS，isotype generating series）**：把重标后相同的结构视作同构，也就是数 **$\mathsf{S}_n$-轨道的个数** $|F[n]/\mathsf{S}_n|$，打包成 $\widetilde{F}(z) = \sum_{n \ge 0} |F[n]/\mathsf{S}_n|\, z^n$。

**例 2.1** : 一些基础的 species 如下: 
1. **$0$：空 species**（empty species；void）

$$0[X]=\varnothing,\qquad 0(z)=0,\qquad\widetilde{0}(z)=0$$

2. **$1$：空集的示性 species**（characteristic of the empty set）。

$$
1[X]=\begin{cases}
\{X\},&X=\varnothing,\\
\varnothing,&\text{其他情形}.
\end{cases}
\qquad
1(z)=1,
\qquad
\widetilde{1}(z)=1.
$$

3. **$Z$：单元素集的 species（species of singletons）。**

$$
\begin{gathered}
Z[X]=\begin{cases}
\{X\},&|X|=1,\\
\varnothing,&\text{其他情形}.
\end{cases}
\\
Z(z)=\sum_{n=0}^{\infty}[n=1]\frac{z^n}{n!}=z,
\qquad
\widetilde{Z}(z)=\sum_{n=0}^{\infty}[n=1]z^n=z
\end{gathered}
$$

4. **$E$：平凡组合结构的 species（species of sets , 包含的结构只有集合本身的species）.** $E[X]:=\{X\}$ .

$$E(z)=\sum_{n=0}^{\infty}\frac{z^n}{n!}=e^z,\qquad\widetilde{E}(z)=\sum_{n=0}^{\infty}z^n=\frac{1}{1-z}$$

5. **$\varepsilon$：以底集元素为结构的 species（species of elements）.** $\varepsilon[X]:=X$ 

$$
\varepsilon(z)=\sum_{n=0}^{\infty}n\frac{z^n}{n!}=ze^z,
\qquad
\widetilde{\varepsilon}(z)=\sum_{n\geqslant0}(z^n-[n=0])=\frac{z}{1-z}
$$

注意，若 $n=0$，则 $\varepsilon[\varnothing]=\varnothing$。

6. **Lin：species of linear orders（线序的 species）.**

$$
\mathrm{Lin}[X]=\{X\text{ 上的所有线序}\},
\qquad
\mathrm{Lin}(z)=\sum_{n=0}^{\infty}n!\frac{z^n}{n!}=\frac{1}{1-z},
\qquad
\widetilde{\mathrm{Lin}}(z)=\sum_{n=0}^{\infty}z^n=\frac{1}{1-z}.
$$

7. **Perm：置换的 species（species of permutations）.** ( 关于它的OGF , 回忆共轭作用下置换的轨道是共轭类, 由循环型决定, 相当于 $n$ 的分拆 )

$$
\begin{gathered}
\mathrm{Perm}[X]:=\{X\text{ 上的所有置换}\},
\qquad
\mathrm{Perm}(z)=\sum_{n=0}^{\infty}n!\frac{z^n}{n!}=\frac{1}{1-z},
\\
\widetilde{\mathrm{Perm}}(z)=\sum_{n=0}^{\infty}p(n)z^n
=\prod_{k=1}^{\infty}\frac{1}{1-z^k}
\end{gathered}
$$

8. **Cyc：cyclic order 对应的 species.** ( 比起 $\mathrm{Lin}$ 的OGF多出一个 $z$ 只是因为一般实际用到的轮换均非空, 所以要求 $\mathrm{Cyc}[\varnothing]=\varnothing$ , 因此需要去掉常数项)

$$
\mathrm{Cyc}(z)=-\ln(1-z),
\qquad
\widetilde{\mathrm{Cyc}}(z)=\frac{z}{1-z}.
$$

若 $n=0$，则 $\mathrm{Cyc}[\varnothing]=\varnothing$。

9. **$P$：子集的 species（species of subsets）。** $P[{X}]=2^X$。

$$
P(z)=e^{2z},
\qquad
\widetilde{P}(z)=\frac{1}{(1-z)^2}.
$$

在 species 上可以定义五种最基本的组合构造：
1. **和 $F + G$**（不交并）：底集 $X$ 上要么放一个 $F$-结构，要么放一个 $G$-结构$$(F+G)[X]:=F[X]\sqcup G[X]$$
2. **积 $F \cdot G$**（有序二分）：把 $X$ 拆成有序两半 $X = X_1 \sqcup  X_2$，左边放 $F$、右边放 $G$ , 具体来说$$(F\cdot G)[X]:=\bigsqcup _{X=X_1\sqcup X_2}F[X_1]\times G[X_2]$$

3. **复合 $F \circ G$**（分块复合，要求 $G[\varnothing] = \varnothing$）：把 $X$ 划分成若干非空块，每块上放一个 $G$-结构，再在“块的集合”上放一个 $F$-结构, 也就是$$(F \circ G)[{X}] \;:=\; \bigsqcup_{\pi \in \mathrm{Par}[{X}]} F[\pi] \times \prod_{B \in \pi} G[B]$$

4. **求导 $F'$**（加一个无标号虚拟点 $*$）：$F'[{X}] := F[X \sqcup  \{*\}]$ , 此时 ( 双射 ) $f:X\to Y$ 给出 $X\sqcup \{ * \}\to Y\sqcup \{ * \}$ 的保持 $*$ 的双射 $f'$, 从而 $F'[f]=f'$ .

5. **标基点 $F^\bullet$**（标出一个元素）：$F^\bullet[{X}] := F[{X}] \times X$. 

6. **限制** $F_n$ : 将 $F$ 限制在基数为 $n$ 的集合上，定义为$$F_n[X]:=\begin{cases}F[X],&|X|=n,\\\varnothing,&\text{其他情形}.\end{cases}$$此外, species $F$ 的非空部分 $F_+$ 定义为$$
F_+[X]:=\begin{cases}
F[X],&|X|\geqslant1,\\
\varnothing,&\text{其他情形}.
\end{cases}
$$

大量常见的组合结构都可以通过这些构造得到.

**例 2.2** : 

1. $P=E\cdot E$ , 即集合可以分解为子集和其补集的并.

2. $\mathrm{Perm}=E\cdot\mathrm{Der}$ , 其中 $\mathrm{Der}$ 是错排对应的 species, 即置换可以分解为不动点+错排.

3.  $F^\bullet=Z \cdot F'$：$Z$ 从 $X$ 中挑一个点当基点, $F'$ 把剩下的点加上虚拟点 $*$ 还原成 $*$ 为基点的带基点 $n$ 元 $F$ 结构.

4. $\mathrm{Lin}=1+Z\cdot\mathrm{Lin}$ , 即非空良序集有最大元, 再分类讨论一下空集情形.

5. 令 $B$ 表示有序 ( 区分左右子树 ) 二叉树对应的 species, 则 $B=1+B\cdot Z\cdot B$ , 这是二叉树的递归结构 ( 回忆二叉树有根.. ).

6. $\operatorname{Perm} = E \circ \operatorname{Cyc}$ , 即置换可以分解为若干个非空无交循环的乘积.

7. $\operatorname{Par} = E \circ E_+$ , 这是集合划分的定义 ( 划分为若干个非空集的无交并 ) .

8. 令 $\mathrm{Tree}$ 表示有标号无根树, 则双根树（Joyal的所谓脊椎动物）相当于两个指定顶点 ( 可以重合 ) 之间的唯一路径构成一条线序, 路径上每个点挂着一棵有根树 $\mathrm{Tree}^{\bullet\bullet} = \mathrm{Lin} \circ \mathrm{Tree}^\bullet$ .

9. 全体映射 $f: X \to X$ 给出一个species $\mathrm{End}$ , 把 $f$ 视作 $x\to f(x)$ 构成的有向图, 则 $\bigcap_{n \ge 1} \operatorname{im}(f^n)$ 上 $f$ 构成一个置换, 其中每个周期点上挂着一棵有根树 $\mathrm{End} = \mathrm{Perm} \circ \mathrm{Tree}^\bullet$ .

## 循环指标级数 $Z_F$

相比于有标号计数, 一般情况下的计数经常需要商去某个群的对称性, 比如说无标号计数则需要商去对称群 $\mathsf{S}_n$ 的作用. 这里我们的一个基本工具是 **Burnside 引理** :

> 设有限群 $G$ 作用在有限集 $X$ 上. 记 $X/G$ 为 $G$-轨道的集合, 则$$|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|$$其中 $X^g=\{x\in X\mid g\cdot x=x\}$ 是被 $g$ 固定的点所成的集合.

> 证明: 对某个轨道 $O$ 和 $x\in O$ , 已知 $|G|=|O| \cdot |\operatorname{Stab}_x|$ , 从而 $\sum_{x\in O}|\operatorname{Stab}_x|=|G|$ . 另一方面, $\sum_{x\in O}|\operatorname{Stab}_x|=\sum_{g\in G}|O^g|$ . 把不同轨道拼起来就得证命题. $\square$ 

> 注: 有一种表示论的解释 ( 虽然证明上本质和上面数两次计数无差异 ), 考虑 $G$ 的表示 $V=\mathbb{Q}[{X}]$ 的特征标 $\chi:g\to \operatorname{Tr}(g)$ , 则由于 $\frac{1}{|G|}\sum g$ 是 $V\to V^G$ 的投影, 因此 $\frac{1}{|G|}\sum \chi(g)=\dim V^G$ , 而每个轨道上这一投影都是常值映射, 因此 $\dim V^G=|X/G|$ ; 另一方面, 考虑 $X$ 中元素作为 $V$ 的一组基, $\frac{1}{|G|}\sum g$ 的迹是 $\frac{1}{|G|}\sum_g |X^g|$ .

譬如说考虑这样一个例子, 对无序分拆 $\mathrm{Par} = E \circ E_+$ , 分拆的方法对分拆的对称性有复杂的影响... 至少我们需要全部的 $|F[n]^{\sigma}|$ , 而共轭置换的不动点大小相同 , 这个只取决于 $\sigma$ 所属的共轭类, 也就是只依赖置换的循环型. 

对置换 $\sigma \in S_n$，记 $t_k(\sigma)$ 为 $\sigma$ 中长度为 $k$ 的循环个数. 给每种循环长度 $k$ 分配一个独立变量 $z_k$ , 定义 **循环指标级数（Cycle Index Series, CIS）**：
$$Z_F(z_1, z_2, \ldots) \;:=\; \sum_{n=0}^{\infty} \frac{1}{n!} \sum_{\sigma \in S_n} |F[n]^\sigma|\, z_1^{t_1(\sigma)} z_2^{t_2(\sigma)} \cdots$$

简便起见, 很多时候 $z_1^{t_1(\sigma)} z_2^{t_2(\sigma)} \cdots$ 记作 $z^\sigma$ .

此时 $F(z)$ 和 $\widetilde{F}(z)$ 都成为 $Z_F$ 的特例 ( 第二个直接使用 Burnside 引理 )
$$\begin{aligned}
F(z)&=\sum_{n \ge 0} |F[n]^{\operatorname{id}}|\,  \frac{z^n}{n!}=Z_F(z, 0, 0, \dots)\\
\widetilde{F}(z)&=\sum_{n \ge 0} |F[n]/\mathsf{S}_n|\, z^n=Z_F(z, z^2, z^3, \dots)
\end{aligned}$$

### CIS 的运算

对上述 species 之间的运算, $F \longmapsto Z_F(z_1, z_2, \dots)$ 对它们**完全封闭**且表现良好, 变成一套很干净的法则 ( 证明在下面 ) ：

| 物种构造 | 母级数 $Z_F$ 上的运算 | 特化到标号 EGF $F(z)$ | 特化到无标号 IGS $\widetilde{F}(z)$ |
|---|---|---|---|
| 和 $F + G$ | $Z_F + Z_G$ | $F(z) + G(z)$ | $\widetilde{F}(z) + \widetilde{G}(z)$ |
| 积 $F \cdot G$ | $Z_F \cdot Z_G$ | $F(z) \cdot G(z)$ | $\widetilde{F}(z) \cdot \widetilde{G}(z)$ |
| 复合 $F \circ G$ | **Plethystic 代入** $z_k \mapsto Z_G(z_k, z_{2k}, z_{3k}, \dots)$ 下复合 $Z_F \circ Z_G$ | $F(G(z))$ | $Z_F\big(\widetilde{G}(z), \widetilde{G}(z^2), \dots\big)$ |
| 求导 $F'$ | $\dfrac{\partial}{\partial z_1} Z_F$ | $F'(z)$ | $\left(\dfrac{\partial}{\partial z_1} Z_F\right)(z, z^2, \dots)$ |
| 打点 $F^\bullet = Z \cdot F'$ | $z_1 \dfrac{\partial}{\partial z_1} Z_F$ | $z F'(z)$ | $z\left(\dfrac{\partial}{\partial z_1} Z_F\right)(z, z^2, \dots)$ |

求和的证明是显然的. 

关于乘积, 一个 $(F \cdot G)$-结构是把点集 ( 有序 ) 拆成两半 $X=X_1\sqcup X_2$ . 注意给定有序分拆, 会贡献不动点的 $\sigma$ 一定满足 $\sigma(X_1)=X_1$ 且 $\sigma(X_2)=X_2$ 所以不妨假设 $\sigma$ 在 $X_1,X_2$ 上的限制分别为 $\sigma_1, \sigma_2$ , 从而 $z^\sigma = z^{\sigma_1}z^{\sigma_2}$ , 而固定的 $a=|X_1|$ 下 $X=X_1\sqcup X_2$ 的不同分拆方法数是 $\binom{n}{a}$ , 因此$$\frac{1}{n!}\sum_{\sigma \in S_n} |(F\cdot G)[n]^\sigma|\, z^{\sigma} = \sum_{a+b=n} \frac{1}{n!}\binom{n}{a} \left(\sum_{\sigma_1 \in S_a} |F[a]^{\sigma_1}| z^{\sigma_1}\right)\left(\sum_{\sigma_2 \in S_b} |G[b]^{\sigma_2}| z^{\sigma_2}\right)$$

由于 $\frac{1}{n!}\binom{n}{a} = \frac{1}{a!b!}$，所以就像 EGF 乘法对应的有标号拼接一样立即得到乘积的公式 $Z_{F\cdot G}=Z_F \cdot Z_G$ .

关于为什么复合对应 plethystic 代入 $z_k \mapsto Z_G(z_k, z_{2k}, z_{3k}, \dots)$ , 考虑 $[n]$ 的分拆 $\pi$ , 因为只统计不动点, 所以在外层 $\sigma$ 作用中, 只需考虑 $\sigma(\pi)=\pi$ 的情况, 而当 $\sigma$ 作为外层置换在 $k$ 个块上以 $k$-循环作用 $B_1 \to B_2 \to \dots \to B_k \to B_1$ 时 , 某个块 $B_i$ 内 $\sigma^k$ 作用的 $r$-循环会对应到 $\sigma$ 在 $\bigsqcup B_i$ 上的一个 $kr$-循环...

关于 $F^\bullet$ , 它的 $Z_{F^\bullet}$ 中只有基点选在不动点中的才会有贡献, 每个被 $\sigma$ 固定的基点都会贡献 $|F[n]^{\sigma}$ , 因此 $Z_{F^\bullet}$ 中 $z^\sigma$ 系数是 $t_1 |F[n]^{\sigma}|$ , 也就是 $z_1 \frac{\partial}{\partial z_1}Z_F$ . 由此也立即得到 $F'$ 对应 $\frac{\partial}{\partial z_1}$ .

### 关于 $Z_F$ 的计算

此外, 关于具体 $Z_F$ 的计算, 直接的想法是考虑按共轭类合并. 对$$Z_F(z_1,z_2,\ldots)=\sum_{n=0}^{\infty}\frac{1}{n!}\sum_{\sigma\in S_n}|F[n]^{\sigma}|z_1^{t_1(\sigma)}z_2^{t_2(\sigma)}\cdots$$来自相同共轭类的 $\sigma$ 具有相同循环型, 对应的单项式相同, 这样的单项式总共有 $n!/C_{\mathsf{S}_n}(\sigma)$ 个 ( $C$ 是中心化子 ) , 因此$$Z_F(z_1, z_2, \dots) = \sum_{n=0}^{\infty} \sum_{\lambda \vdash n} \frac{\vert{}F[n]^{\sigma_\lambda}\vert{}}{\vert{}C_{S_n}(\sigma_\lambda)\vert{}}\, z_1^{t_1(\lambda)} z_2^{t_2(\lambda)} \cdots$$

当然这样可以计算仍然麻烦. 

> 一个例子是计算 $Z_E(z_1,z_2,\ldots)=\exp\!\left(\displaystyle\sum_{k=1}^{\infty}\dfrac{z_k}{k}\right)$（回忆 $E[{X}]=\{X\}$） . 此时 $|C_{\mathsf{S}_n}(\sigma_\lambda)|=\prod_j j^{t_j} (t_j!)$ , 因为共轭会把 $j$-循环恰好保序的映到另一个 $j$-循环. 代入上面的公式立即得到上式... 这无疑比较野蛮很不范畴.


一种有用的视角是将 $Z_F$ 是作另一个 species $\operatorname{Aut} _F$ 的 EGF 的特殊值, 这样可以使用大量 EGF 已有的良好性质. 具体来说, 可以考虑和Burnside引理中类似的交换求和$$Z_F(z_1, z_2, \dots) = \sum_{n=0}^{\infty} \frac{1}{n!} \sum_{\sigma \in S_n} \vert{}F[n]^\sigma\vert{}\, z^\sigma  =  \sum_{n=0}^{\infty} \left( \sum_{\substack{s \in F[n] \\ \sigma \in \mathrm{Stab}_s}} z^\sigma \right) \frac{1^n}{n!}$$

这里括号里求和的对象实际上对应一个加权的 species $\operatorname{Aut} _F$ . 对满足 $\sigma(s)=s$ 的二元组 $(s,\sigma)$ , 给每个二元组赋予权重 $z^{\sigma}$ , 对双射 $\beta: U \xrightarrow{\sim} V$ 可以自然的定义为 $(s, \sigma) \mapsto (F[\beta](s), \beta  \sigma  \beta^{-1})$ . 这个加权物种的 EGF 是 $\sum_{n=0}^{\infty} \left( \sum_{\substack{s \in F[n] \\ \sigma \in \mathrm{Stab}_s}} z^\sigma \right) \frac{x^n}{n!}$ , 上式就是它在 $1$ 处的取值, 它可以很轻松的算出 $Z_E$ ( 见下面例子 ).

> 注: 一个 $(F \cdot G)$-结构是把点集拆成两半 $(s_1, s_2)$ , 它的自同构也必然分别作用在两半上 $\sigma = (\sigma_1, \sigma_2)$ , 且权重相乘 $z^\sigma = z^{\sigma_1}z^{\sigma_2}$ . 所以 $\operatorname{Aut}_{F \cdot G} = \operatorname{Aut}_F \cdot \operatorname{Aut}_G$ . 这样可以获得一个 $Z_{F\cdot G}=Z_F\cdot Z_G$ 的一句话证明.

**例 3.1** : 

1. $Z_0=0$ , $Z_1=1$ , $Z_Z=z_1$ .

2. $Z_E(z_1,z_2,\ldots)=\exp\!\left(\displaystyle\sum_{k=1}^{\infty}\dfrac{z_k}{k}\right)$ . 这里 $\operatorname{Aut} _E$ 相当于加权 $\mathrm{Perm}=E\circ \mathrm{Cyc}$ , 则它们的 EGF 形如 $\exp(\mathrm{Cyc}(x))$ , 而考虑到每个 $k$-循环的权重是 $z_k$ , 所以 $\mathrm{Cyc}(x)=\sum_{k=1}^{\infty} \frac{z_k }{k}x^k$ , 再取 $x=1$ 即可.

3. 对 $\varepsilon = E^\bullet$ , 考虑 $E^\bullet=Z\cdot E'$ , 因此 $Z_{\varepsilon}=z_1 \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ . 

4. $Z_{\mathrm{Lin}}(z_1,z_2,\ldots)=\displaystyle\sum_{n\geqslant0}z_1^n=\dfrac{1}{1-z_1}$ （只有 $\sigma=\operatorname{id}$ 会固定线序）

5. $Z_{\mathrm{Perm}}(z_1,z_2,\ldots)=\displaystyle\prod_{k=1}^{\infty}\dfrac{1}{1-z_k}$（每个循环型对应的 $z_1^{t_1}z_2^{t_2}\cdots$ 被计数了共轭类轨道次, 而 $|F[n]^{\sigma}|$ 则是稳定子大小, 与 $n!$ 抵消.. ）

一个比较基本的表如下:

| 物种 $F$ | 含义 | $F(z)$ | $\widetilde{F}(z)$ | $Z_F(z_1, z_2, \dots)$ | 心算关键 |
|---|---|---|---|---|---|
| $O,\ I$（即 $1$） | 空物种 / 空集指示 | $0,\ 1$ | $0,\ 1$ | $0,\ 1$ | 平凡 |
| $Z$ | 单元素集 | $z$ | $z$ | $z_1$ | 只有 $n=1$ |
| $E$ | 集合 $E[{X}]=\{X\}$ | $e^z$ | $\frac{1}{1-z}$ | $\exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ | 恒有 $|E[n]^\sigma|=1$，各 $t_k$ 独立求和 $\sum \frac{(z_k/k)^{t_k}}{t_k!}$ |
| $\varepsilon = E^\bullet$ | 元素 $\varepsilon[{X}]=X$ | $ze^z$ | $\frac{z}{1-z}$ | $z_1 \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ | $|\varepsilon[n]^\sigma| = t_1(\sigma)$，即 $z_1 \frac{\partial}{\partial z_1} Z_E$ |
| $\mathrm{Lin}$ | 线序 | $\frac{1}{1-z}$ | $\frac{1}{1-z}$ | $\frac{1}{1-z_1}$ | 线序**刚性**（仅 $\sigma=\operatorname{id}$ 固定，$n!$ 消掉） |
| $\mathrm{Perm}$ | 置换 | $\frac{1}{1-z}$ | $\prod_{k \ge 1}\frac{1}{1-z^k}$ | $\prod_{k \ge 1} \frac{1}{1-z_k}$ | $S_n$ 共轭作用，不动点即中心化子，分子分母约成 $1$！ |
| $\mathrm{Cyc}$ | 循环序（$n \ge 1$） | $-\ln(1-z)$ | $\frac{z}{1-z}$ | $\sum_{m \ge 1} \frac{\varphi(m)}{m}\ln\frac{1}{1-z_m}$ | **讲义未算，见下文 3 行推导！** |

### 一些应用

**例 3.2** : 回忆有序二叉树满足 $B = 1 + B \cdot Z \cdot B$ , 因此 $B(z)=1+zB(z)^2$ , 解得 $B(z) = \frac{1-\sqrt{1-4z}}{2z} = \sum_{n \ge 0} C_n z^n$ ( Catalan 数 ) . 之所以这个生成函数看着这么像 OGF , 是因为二叉树有根且有序二叉树区分左右子树, 所以不存在任何非平凡的重标号自同构, 重标号直接给出 $n!$ 种不同的方案. 也就是说 $n$ 个顶点的**标号**二叉树有 $|B[n]| = n! \, C_n$ 个 , 同时 $Z_B(z_1, z_2, \dots) = B(z_1)$ 只含 $z_1$，从而 $\widetilde{B}(z) = B(z) = \sum C_n z^n$ ( 无标号二叉树恰有 $C_n$ 个 ) .

**例 3.3** :  "由连通分支无序拼成"的结构会具有 $F = E \circ F^{\mathrm{conn}}$ 形式 ( 比如图 $\mathrm{Graph} = E \circ \mathrm{Graph}^{\mathrm{conn}}$ , 集合划分 $\mathrm{Par} = E \circ E_+$ , 置换 $\mathrm{Perm} = E \circ \mathrm{Cyc}$ ) . 因为 $Z_E = \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$，套一次 plethystic 代入就得到$$\log Z_F = \sum_{k \ge 1} \frac{1}{k} Z_{F^{\mathrm{conn}}}(z_k, z_{2k}, \ldots)$$因此得到 $\log F(z) = F^{\mathrm{conn}}(z)$ 和无标号欧拉变换 $\log \widetilde{F}(z) = \sum_{k \ge 1} \frac{1}{k}\widetilde{F^{\mathrm{conn}}}(z^k)$ .

**例 3.4** :  我们希望证明著名的 Cayley 公式, 即 $n$ 个带标号顶点的无根树总数为 $n^{n-2}$ . 前面我们已经得到 $\mathrm{Tree}^{\bullet\bullet} = \mathrm{Lin} \circ \mathrm{Tree}^\bullet$ 和 $\mathrm{End} = \mathrm{Perm} \circ \mathrm{Tree}^\bullet$ , 而 $|\mathrm{Tree}^{\bullet\bullet}[n]|=n^2|\mathrm{Tree}[n]|$ , 同时 $|\mathrm{End}[n]|=n^n$ , 而 $\mathrm{Lin}$ 与 $\mathrm{Perm}$ 的 EGF 相同 ( 有标号时数量相同 ) , 从而立即得到公式. 实际上选定一个 $\mathrm{Lin}[n]$ 和 $\mathrm{Perm}[n]$ 的双射, 甚至可以得到 $n\ne 0$ 时 $\mathrm{Tree}^{\bullet\bullet}[n]$ 和 $\mathrm{End}[n]$ 的显式双射. ( 当然注意到这个例子只依赖 EGF 的复合, 本质和species无关 , 这个显式双射也不可能具有函子性 ).











----------------
把 $F = E \circ F^{\mathrm{conn}}$ 与 $Z_E = \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ 直接代入定理 8.23，**一行取对数**即得定理 8.30 的全部三条：
$$\log Z_F = \sum_{k \ge 1} \frac{1}{k} Z_{F^{\mathrm{conn}}}(z_k, z_{2k}, \ldots) \quad \Longrightarrow \quad \begin{cases} \log F(z) = F^{\mathrm{conn}}(z) & (z_1=z,\ z_{\ge 2}=0), \\ \log \widetilde{F}(z) = \sum_{k \ge 1} \frac{1}{k} \widetilde{F^{\mathrm{conn}}}(z^k) & (z_k = z^k). \end{cases}$$
这就完美解释了例 8.26 与例 8.28 的鲜明对照：
- **有序合成** $\mathrm{Comp} = \mathrm{Lin} \circ E_+$：因为 $Z_{\mathrm{Lin}} = \frac{1}{1-z_1}$ **只含 $z_1$**，所以 $\widetilde{\mathrm{Comp}}(z) = \frac{1}{1 - \widetilde{E_+}(z)} = \frac{1-z}{1-2z}$；
- **无序划分** $\mathrm{Par} = E \circ E_+$：因为 $Z_E$ 含所有 $z_k$，所以 $\log \widetilde{\mathrm{Par}}(z) = \sum_{k \ge 1} \frac{1}{k}\widetilde{E_+}(z^k) = \sum_{k, j \ge 1} \frac{z^{kj}}{k} = \sum_{j \ge 1} \ln\frac{1}{1-z^j}$，取指数立得整数分拆生成函数 $\prod_{j \ge 1}\frac{1}{1-z^j}$！
