---
title: notes-on-combinatorial-species
date: 2026-12-21
category: miscellaneous/inbox/unclassified
---

我看了一下这组组合讲义，combinatorial species 的内容其实横跨三讲：
- [combinatorics-course-notes-07.md](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-07/combinatorics-course-notes-07.md#L276-L441)（§7.2：species 的基本定义、EGF、IGS 与基础例子）
- [combinatorics-course-notes-08.md](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md)（整讲：Burnside 引理、循环指标级数 CIS、物种运算 $+, \cdot, \circ$、plethystic 代入与连通分解）
- [combinatorics-course-notes-09.md](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-09/combinatorics-course-notes-09.md#L11-L127)（§9.1：求导、打点与 Cayley 公式的 Joyal 证明）

而且这三讲跟 Serre 第七节非常像——讲义里把**最核心的三个证明全部黑盒跳过了**（乘积公式 $Z_{F\cdot G} = Z_F Z_G$、复合的 plethystic 代入公式 $Z_{F\circ G} = Z_F \circ Z_G$、导数公式 $Z_{F'} = \frac{\partial}{\partial z_1} Z_F$），定义 8.16 的复合公式写法上也有个值得注意的小漏洞。

下面还是按“**完全自洽的四个核心纲领 $\to$ 分模块展开与全部黑盒拆解**”的教材式结构来整理（不改动你的任何本地文件）。

---

# 第一部分：Combinatorial Species 的四个核心纲领（完全自洽版）

### 背景：传统生成函数的两大痛点，以及 Joyal 的破局思路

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

---

### 纲领一：用函子把“与标号名字无关的组合结构”变成一等公民

**自然想法**：
什么叫“一类组合结构”（比如图、树、置换、集合划分）？
- 给任意一个有限集 $X$（当作标号集），都能说出“$X$ 上所有该类结构的集合” $F[{X}]$；
- 并且“标号的具体名字不重要”：只要给定一个重新贴标签的双射 $\sigma: X \xrightarrow{\sim} Y$，就应该自然诱导一个把 $X$ 上结构搬运成 $Y$ 上结构的双射 $F[\sigma]: F[{X}] \xrightarrow{\sim} F[Y]$，且满足两次重标等于复合重标（$F[\sigma\circ\tau] = F[\sigma]\circ F[\tau]$，$F[\operatorname{id}] = \operatorname{id}$）。

用范畴论一句话说完，一个 **combinatorial species** 就是一个函子：
$$F : \mathrm{FinSet}^{\times} \longrightarrow \mathrm{FinSet}^{\times}$$
（$\mathrm{FinSet}^\times$ 是“有限集 + 双射”构成的群胚）。

**立刻得到的统一视野**：
对底集 $[n] = \{1, \dots, n\}$，自同构群 $S_n = \operatorname{Aut}([n])$ 通过 $F[\sigma]$ 自然作用在 $F[n]$ 上。于是传统组合的两套计数变成了**同一个对象的两种读取方式**：
- **标号计数（EGF）**：直接数集合大小 $|F[n]|$，打包成 $F(z) = \sum_{n \ge 0} |F[n]| \frac{z^n}{n!}$；
- **无标号计数（IGS，isotype generating series）**：把重标后相同的结构视作同构，也就是数 **$S_n$-轨道的个数** $|F[n]/S_n|$，打包成 $\widetilde{F}(z) = \sum_{n \ge 0} |F[n]/S_n|\, z^n$。

---

### 纲领二：为什么必须引入循环指标级数 $Z_F$？（Burnside 引理暴露的信息缺口）

**核心追问**：为什么只知道 $\widetilde{F}(z)$ 和 $\widetilde{G}(z)$，却算不出复合 $\widetilde{F \circ G}(z)$？

回忆 **Burnside 引理**：轨道数等于对群中所有置换的不动点数求平均，即
$$|F[n]/S_n| \;=\; \frac{1}{n!} \sum_{\sigma \in S_n} |F[n]^\sigma|$$
对比一下 $F(z)$ 和 $\widetilde{F}(z)$ 各自保留了多少关于 $S_n$-作用的信息：
- **标号级数 $F(z)$** 只看了 **$\sigma = \operatorname{id}$** 这一个置换的不动点数 $|F[n]^{\operatorname{id}}| = |F[n]|$；
- **无标号级数 $\widetilde{F}(z)$** 虽然看了所有 $\sigma \in S_n$ 的不动点，但它把不同置换的贡献全部混加在同一个系数 $z^n$ 里——**丢失了“哪些不动点来自哪种循环结构的置换”的信息**！

为什么丢失循环结构信息在复合 $F \circ G$ 里会致命？  
想一下 $\mathrm{Par} = E \circ E_+$ 的例子：一个置换 $\sigma$ 要固定一个集合划分 $\pi$，并不需要把每个块都固定在原地——$\sigma$ 可以把 **$k$ 个大小相同的块轮换成一个 $k$-循环**！如果外层 $F$ 是有序的 $\mathrm{Lin}$，$\sigma$ 不能轮换任何块（只能固定每个块，对应 $1$-循环）；但外层 $F$ 是无序集合 $E$ 时，$\sigma$ 可以任意轮换块（产生任意长度的 $k$-循环）！而对于一个被 $\sigma$ 轮换的 $k$-循环块组，它内部每个块只要被 $\sigma^k$ 固定就行了。  
所以：**要让复合运算在生成级数层面封闭，就必须把不同循环类型的置换分开记账！**

**自然解法**：
对置换 $\sigma \in S_n$，记 $t_k(\sigma)$ 为 $\sigma$ 中长度为 $k$ 的循环个数（因为共轭置换的固定点数相同，$|F[n]^\sigma|$ 只依赖于循环类型 $(t_1, t_2, \dots)$）。给每种循环长度 $k$ 分配一个独立变量 $z_k$，定义 **循环指标级数（Cycle Index Series, CIS）**：
$$Z_F(z_1, z_2, \ldots) \;:=\; \sum_{n=0}^{\infty} \frac{1}{n!} \sum_{\sigma \in S_n} |F[n]^\sigma|\, z_1^{t_1(\sigma)} z_2^{t_2(\sigma)} \cdots$$
它就是整个物种理论的**总信息母舰**：
1. 令 $z_1 = z,\ z_2 = z_3 = \cdots = 0$（杀掉所有含长度 $\ge 2$ 循环的置换，只留 $\sigma = \operatorname{id}$）$\implies$ 立刻回收标号级数 **$F(z) = Z_F(z, 0, 0, \dots)$**；
2. 令 $z_k = z^k$（因为 $\sum k t_k(\sigma) = n$，单项式全变成 $z^n$，再套 Burnside 引理）$\implies$ 立刻回收无标号级数 **$\widetilde{F}(z) = Z_F(z, z^2, z^3, \dots)$**！

---

### 纲领三：在结构层面建立“组合微积分”，把所有级数公式统一成 $F \mapsto Z_F$ 的运算保持

现在我们直接在 species 上定义五种最基本的组合构造：
1. **和 $F + G$**（不交并）：底集 $X$ 上要么放一个 $F$-结构，要么放一个 $G$-结构；
2. **积 $F \cdot G$**（有序二分）：把 $X$ 拆成有序两半 $X = X_1 \amalg X_2$，左边放 $F$、右边放 $G$；
3. **复合 $F \circ G$**（分块套娃，要求 $G[\varnothing] = \varnothing$）：把 $X$ 划分成若干非空块，每块上放一个 $G$-结构，再在“块的集合”上放一个 $F$-结构；
4. **求导 $F'$**（加一个无标号虚拟点 $*$）：$F'[{X}] := F[X \amalg \{*\}]$；
5. **打点 $F^\bullet$**（标出一个根元素）：$F^\bullet[{X}] := F[{X}] \times X$（显然同构于 $Z \cdot F'$：先从 $X$ 中挑一个点当根，再把剩下的点加上虚拟点 $*$ 还原成 $X$ 上放 $F$）。

**全套理论的核心奇迹**：母级数映射 $F \longmapsto Z_F(z_1, z_2, \dots)$ 对这五种构造**完全封闭**，变成一套极干净的微积分法则：

| 物种构造 | 母级数 $Z_F$ 上的运算 | 特化到标号 EGF $F(z)$ | 特化到无标号 IGS $\widetilde{F}(z)$ |
|---|---|---|---|
| 和 $F + G$ | $Z_F + Z_G$ | $F(z) + G(z)$ | $\widetilde{F}(z) + \widetilde{G}(z)$ |
| 积 $F \cdot G$ | $Z_F \cdot Z_G$ | $F(z) \cdot G(z)$ | $\widetilde{F}(z) \cdot \widetilde{G}(z)$ |
| 复合 $F \circ G$ | **Plethystic 代入** $Z_F \circ Z_G$ | $F(G(z))$ | $Z_F\big(\widetilde{G}(z), \widetilde{G}(z^2), \dots\big)$ |
| 求导 $F'$ | $\dfrac{\partial}{\partial z_1} Z_F$ | $F'(z)$ | $\left(\dfrac{\partial}{\partial z_1} Z_F\right)(z, z^2, \dots)$ |
| 打点 $F^\bullet = Z \cdot F'$ | $z_1 \dfrac{\partial}{\partial z_1} Z_F$ | $z F'(z)$ | $z\left(\dfrac{\partial}{\partial z_1} Z_F\right)(z, z^2, \dots)$ |

**最让人拍案叫绝的两个机制**（下面第二部分会给出完全严格的短证明）：
- **为什么复合对应 plethystic 代入 $z_k \mapsto Z_G(z_k, z_{2k}, z_{3k}, \dots)$？**  
  因为当外层置换 $\bar{\sigma}$ 把 $k$ 个块轮换成一个 **$k$-循环** $B_1 \to B_2 \to \dots \to B_k \to B_1$ 时，第一块 $B_1$ 上的 $G$-结构只需被 $\sigma^k|_{B_1}$ 固定（其余 $k-1$ 块随之唯一确定）；而 $\sigma^k|_{B_1}$ 里的每一个 **$r$-循环**，在原集合 $B_1 \amalg \dots \amalg B_k$ 上被 $\sigma$ 展开后，正好变成一个长度为 **$kr$** 的循环！所以代表 $k$-循环块的变量 $z_k$，必须替换成“把 $z_r$ 全改成 $z_{kr}$ 后的 $Z_G$”！
- **为什么求导 $F'$ 对应 $\frac{\partial}{\partial z_1}$？**  
  因为 $F'[{X}] = F[X \amalg \{*\}]$ 里，置换 $\sigma$ 必须固定那个额外点 $*$，所以 $*$ 就是 $\sigma$ 的一个 **$1$-循环**！反过来看，从 $F[n+1]$ 的任意一个 $\widetilde{\sigma}$-不动结构里挑一个 $1$-循环删掉当作 $*$，恰好有 $t_1(\widetilde{\sigma})$ 种挑法，并把 $z_1^{t_1}$ 降成 $z_1^{t_1 - 1}$——这就是 $\frac{\partial}{\partial z_1}$！

---

### 纲领四：把组合计数变成“解物种方程”——连同“不同构但等势”的绝杀技

一旦有了纲领三的字典，组合计数彻底告别手算系数，变成**直接对结构列方程**：
1. **乘法分解**：错排 $\mathrm{Perm} = E \cdot \mathrm{Der}$，子集 $P = E \cdot E$，线序 $\mathrm{Lin} = 1 + Z \cdot \mathrm{Lin}$，二叉树 $B = 1 + B \cdot Z \cdot B$；
2. **复合与连通分解（指数公式的完全体）**：任何“由连通分支无序拼成”的结构都满足 **$F = E \circ F^{\mathrm{conn}}$**（比如图 $\mathrm{Graph} = E \circ \mathrm{Graph}^{\mathrm{conn}}$，集合划分 $\mathrm{Par} = E \circ E_+$，置换 $\mathrm{Perm} = E \circ \mathrm{Cyc}$）。因为 $Z_E = \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$，套一次 plethystic 代入就立刻同时吐出标号指数公式 $\log F(z) = F^{\mathrm{conn}}(z)$ 和无标号欧拉变换 $\log \widetilde{F}(z) = \sum_{k \ge 1} \frac{1}{k}\widetilde{F^{\mathrm{conn}}}(z^k)$！
3. **打点 + 复合的巅峰表演（Joyal 证 Cayley 公式 $n^{n-2}$）**：  
   有些 species **作为函子不同构**（对称群作用完全不同），但对每个 $n$ 基数恰好相等（**等势**，即 EGF 相同）——最经典的例子就是**线序 $\mathrm{Lin}$ 和置换 $\mathrm{Perm}$**（两者在 $[n]$ 上都是 $n!$ 个，EGF 都是 $\frac{1}{1-z}$，尽管 $\widetilde{\mathrm{Lin}}(z) = \frac{1}{1-z} \neq \prod \frac{1}{1-z^k} = \widetilde{\mathrm{Perm}}(z)$）。  
   而把它们分别和有根树 $\mathrm{Tree}^\bullet$ 做复合：
   - **双根树（脊椎动物）**：两个指定顶点之间的唯一路径构成一条线序，路径上每个点挂着一棵有根树 $\implies \mathrm{Tree}^{\bullet\bullet} = \mathrm{Lin} \circ \mathrm{Tree}^\bullet$；
   - **自映射 $f: X \to X$**：反复迭代最终落在周期点集 $\operatorname{eim}(f) = \bigcap_{n \ge 1} \operatorname{im}(f^n)$ 上构成一个置换，每个周期点上挂着一棵有根树 $\implies \mathrm{End} = \mathrm{Perm} \circ \mathrm{Tree}^\bullet$！
   
   因为 EGF 只认基数、不管群作用，$\mathrm{Lin}(z) = \mathrm{Perm}(z)$ 一步推出 $\mathrm{Tree}^{\bullet\bullet}(z) = \mathrm{End}(z)$，对比系数立刻得到 $n^2 |\mathrm{Tree}[n]| = n^n \implies |\mathrm{Tree}[n]| = n^{n-2}$！

---

# 第二部分：分模块展开（拆开讲义里的三大黑盒证明 + 细节纠偏）

下面把三讲里的物种内容重组成 **4 个紧凑模块**，重点补全讲义略掉的全部关键证明，并顺手标出讲义原文里几处值得留意的写法细节。

---

## 模块一：基础定义、Burnside 与母级数 $Z_F$（合并 §7.2 + §8.1）

### 1. 按共轭类改写 $Z_F$（你自己在 L137 写出的黄金公式）
讲义中先定义了 $Z_F = \sum_{n \ge 0} \frac{1}{n!} \sum_{\sigma \in S_n} |F[n]^\sigma| z_1^{t_1} z_2^{t_2} \cdots$。因为同一共轭类里的置换循环型相同、不动点数也相同，而共轭类大小是 $\frac{n!}{|C_{S_n}(\sigma_\lambda)|}$，你自己在 [combinatorics-course-notes-08.md](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L137) 写出的化简式是整个 §8.1 最好用的计算引擎：
$$Z_F(z_1, z_2, \ldots) \;=\; \sum_{n=0}^{\infty} \sum_{\lambda \vdash n} \frac{|F[n]^{\sigma_\lambda}|}{|C_{S_n}(\sigma_\lambda)|}\, z_1^{t_1(\lambda)} z_2^{t_2(\lambda)} \cdots, \qquad |C_{S_n}(\sigma_\lambda)| = \prod_{k \ge 1} k^{t_k}\, t_k!$$

### 2. 基础积木表（补上讲义漏算的 $Z_{\mathrm{Cyc}}$！）
用上面这个公式，所有基础物种的 $Z_F$ 全都是一行心算：

| 物种 $F$ | 含义 | $F(z)$ | $\widetilde{F}(z)$ | $Z_F(z_1, z_2, \dots)$ | 心算关键 |
|---|---|---|---|---|---|
| $O,\ I$（即 $1$） | 空物种 / 空集指示 | $0,\ 1$ | $0,\ 1$ | $0,\ 1$ | 平凡 |
| $Z$ | 单元素集 | $z$ | $z$ | $z_1$ | 只有 $n=1$ |
| $E$ | 集合 $E[{X}]=\{X\}$ | $e^z$ | $\frac{1}{1-z}$ | $\exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ | 恒有 $|E[n]^\sigma|=1$，各 $t_k$ 独立求和 $\sum \frac{(z_k/k)^{t_k}}{t_k!}$ |
| $\varepsilon = E^\bullet$ | 元素 $\varepsilon[{X}]=X$ | $ze^z$ | $\frac{z}{1-z}$ | $z_1 \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ | $|\varepsilon[n]^\sigma| = t_1(\sigma)$，即 $z_1 \frac{\partial}{\partial z_1} Z_E$ |
| $\mathrm{Lin}$ | 线序 | $\frac{1}{1-z}$ | $\frac{1}{1-z}$ | $\frac{1}{1-z_1}$ | 线序**刚性**（仅 $\sigma=\operatorname{id}$ 固定，$n!$ 消掉） |
| $\mathrm{Perm}$ | 置换 | $\frac{1}{1-z}$ | $\prod_{k \ge 1}\frac{1}{1-z^k}$ | $\prod_{k \ge 1} \frac{1}{1-z_k}$ | $S_n$ 共轭作用，不动点即中心化子，分子分母约成 $1$！ |
| $\mathrm{Cyc}$ | 循环序（$n \ge 1$） | $-\ln(1-z)$ | $\frac{z}{1-z}$ | $\sum_{m \ge 1} \frac{\varphi(m)}{m}\ln\frac{1}{1-z_m}$ | **讲义未算，见下文 3 行推导！** |

**补全 $Z_{\mathrm{Cyc}}$（串联第 7 讲数论函数与第 8 讲 CIS 的绝佳例子）**：
- 一个 $n$-循环 $c \in \mathrm{Cyc}[n]$ 被 $\sigma \in S_n$ 固定，当且仅当 $\sigma$ 是 $c$ 的幂 $\sigma = c^r$（$1 \le r \le n$）。
- 设 $\gcd(r, n) = d$，令 $m = n/d$，则 $c^r$ 分解为 $d$ 个长度为 $m$ 的循环（循环单项式为 $z_m^d$），且这样的 $r$ 恰有 $\varphi(m)$ 个！
- 因为共有 $(n-1)!$ 个 $n$-循环，交换对 $(\sigma, c)$ 的求和顺序得：
  $$Z_{\mathrm{Cyc}} = \sum_{n \ge 1} \frac{1}{n!} \cdot (n-1)! \sum_{d \mid n} \varphi(n/d)\, z_{n/d}^d = \sum_{m \ge 1} \frac{\varphi(m)}{m} \sum_{d \ge 1} \frac{z_m^d}{d} = \sum_{m \ge 1} \frac{\varphi(m)}{m} \ln\frac{1}{1 - z_m}$$
- 瞬间三重验算：
  1. 令 $z_1=z, z_{\ge 2}=0 \implies \mathrm{Cyc}(z) = -\ln(1-z)$；
  2. 令 $z_k = z^k \implies \widetilde{\mathrm{Cyc}}(z) = \sum_{n \ge 1} \frac{z^n}{n}\sum_{m \mid n}\varphi(m) = \sum_{n \ge 1} z^n = \frac{z}{1-z}$（用到了 $\sum_{m \mid n}\varphi(m) = n$！）；
  3. 求偏导 $\frac{\partial}{\partial z_1} Z_{\mathrm{Cyc}} = \frac{1}{1-z_1} = Z_{\mathrm{Lin}}$，在 CIS 层面直接验证了第 9 讲例 9.2 的 $\mathrm{Cyc}' = \mathrm{Lin}$！

---

## 模块二：物种运算（$+,\ \cdot,\ \circ$）与 Plethystic 代入（拆开 §8.2 的全部黑盒！）

### 0. 先纠正讲义定义 8.16 的一个小严谨度问题
讲义 [combinatorics-course-notes-08.md](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L231-L239) 把复合写成“遍历从 $X$ 到某个集合 $Y$ 的所有满射 $f: X \twoheadrightarrow Y$”。如果字面遍历所有满射和所有目标集 $Y$，不仅不是集合，即使固定 $Y$ 也会把同一个分块按 $\operatorname{Aut}(Y)$ 重复计数。  
标准且完全无歧义的定义是**遍历 $X$ 的所有集合划分 $\pi \in \mathrm{Par}[{X}]$**（即由非空两两不交子集组成的集合族，其并为 $X$）：
$$(F \circ G)[{X}] \;:=\; \coprod_{\pi \in \mathrm{Par}[{X}]} F[\pi] \times \prod_{B \in \pi} G[B]$$
（这也一眼解释了为什么必须假设 **$G[\varnothing] = \varnothing$**：划分 $\pi$ 中的块都非空；若允许空块，同一个 $X$ 上就可以塞入任意多个空块，$(F\circ G)[{X}]$ 会变成无限集，对应形式幂级数复合 $F(G(z))$ 要求 $G(0) = 0$。）

### 1. 拆开黑盒一：定理 8.21（$Z_{F\cdot G} = Z_F \cdot Z_G$）的 3 行严格证明
对 $\sigma \in S_n$，$(F \cdot G)[n]$ 中被 $\sigma$ 固定的结构，就是一个满足**$\sigma(X_1)=X_1$ 且 $\sigma(X_2)=X_2$** 的有序拆分 $[n] = X_1 \amalg X_2$，配上一个 $\sigma|_{X_1}$-不动 $F$-结构和一个 $\sigma|_{X_2}$-不动 $G$-结构。  
反过来，先固定拆分 $[n] = X_1 \amalg X_2$（设 $|X_1|=a, |X_2|=b, a+b=n$，共有 $\binom{n}{a}$ 种选法），则保持该拆分的置换 $\sigma$ 与 $(\sigma_1, \sigma_2) \in S_{X_1} \times S_{X_2}$ 一一对应，且循环单项式直接相乘：$z^{\mathrm{cyc}(\sigma)} = z^{\mathrm{cyc}(\sigma_1)} z^{\mathrm{cyc}(\sigma_2)}$！于是：
$$\frac{1}{n!}\sum_{\sigma \in S_n} |(F\cdot G)[n]^\sigma|\, z^{\mathrm{cyc}(\sigma)} = \sum_{a+b=n} \frac{1}{n!}\binom{n}{a} \left(\sum_{\sigma_1 \in S_a} |F[a]^{\sigma_1}| z^{\mathrm{cyc}(\sigma_1)}\right)\left(\sum_{\sigma_2 \in S_b} |G[b]^{\sigma_2}| z^{\mathrm{cyc}(\sigma_2)}\right)$$
由于 $\frac{1}{n!}\binom{n}{a} = \frac{1}{a!b!}$，对 $n \ge 0$ 求和即得 **$Z_{F \cdot G} = Z_F \cdot Z_G$**！$\square$

### 2. 拆开黑盒二：定理 8.23（$Z_{F \circ G} = Z_F \circ Z_G$）的完全透明证明
这是整个物种理论最核心、也最容易被当成黑盒的定理。证明只需两步：

**第一步（几何机制：看一个 $k$-循环块组）**：  
设 $\sigma \in S_n$ 固定一个 $(F \circ G)$-结构 $(\pi, \alpha, (g_B)_{B\in\pi})$。那么 $\sigma$ 必然诱导块集合 $\pi$ 上的一个置换 $\bar{\sigma}$，且 $\bar{\sigma}$ 固定 $\alpha \in F[\pi]$。  
把 $\pi$ 按 $\bar{\sigma}$ 拆成互不相交的循环；看其中任意一个长度为 $k$ 的块循环：
$$B_1 \xrightarrow{\;\sigma\;} B_2 \xrightarrow{\;\sigma\;} \cdots \xrightarrow{\;\sigma\;} B_k \xrightarrow{\;\sigma\;} B_1$$
记每块大小 $|B_1| = \dots = |B_k| = d$，它们的并为 $U = B_1 \amalg \dots \amalg B_k$（$|U| = kd$）。
1. 一旦选定第一块上的结构 $g_1 \in G[B_1]$，其余块上的结构必须唯一地由搬运确定：$g_2 = G[\sigma](g_1), \dots, g_k = G[\sigma^{k-1}](g_1)$；
2. 绕回 $B_1$ 时，唯一相容条件是：**$\tau := \sigma^k|_{B_1}$ 固定 $g_1 \in G[B_1]$**！
3. **循环长度拉长规律**：任取 $u \in B_1$，若 $u$ 在 $\tau = \sigma^k|_{B_1}$ 中的循环长度为 $r$，则在 $\sigma|_U$ 中 $u$ 依次走过 $B_1, B_2, \dots, B_k$，共走 **$kr$ 步**才回到 $u$！因此 $\tau$ 的每个 $r$-循环恰好对应 $\sigma|_U$ 的一个 $(kr)$-循环：
   $$z^{\mathrm{cyc}(\sigma|_U)} \;=\; z_k^{t_1(\tau)} z_{2k}^{t_2(\tau)} z_{3k}^{t_3(\tau)} \cdots$$

**第二步（精准计数：看阶乘如何全部魔法般消掉！）**：  
为把无序的块集合 $\pi$（设 $|\pi| = m$）变成标号块 $(B_1, \dots, B_m)$，给 $m$ 个块贴上 $[m]$ 的编号——这正好重复计数 $m!$ 次，所以乘 $\frac{1}{m!}$。现在统计四元组 $\big(\bar{\sigma} \in S_m,\ \alpha \in F[m]^{\bar{\sigma}},\ (B_1, \dots, B_m),\ \sigma\big)$：
- 固定 $\bar{\sigma} \in S_m$ 及其不动结构 $\alpha \in F[m]^{\bar{\sigma}}$，设 $\bar{\sigma}$ 的各个循环长度依次为 $k_1, k_2, \dots, k_\ell$（$\sum k_j = m$），对应每个循环里每块的大小为 $d_1, \dots, d_\ell$（满足 $\sum k_j d_j = n$）。
- 先把 $[n]$ 拆成各循环占用的总集合 $U_1 \amalg \dots \amalg U_\ell$（$|U_j| = k_j d_j$）：有**多项式系数** $\dfrac{n!}{\prod_j (k_j d_j)!}$ 种方式。
- 对单个长度为 $k$、每块大小为 $d$ 的循环集合 $U$（$|U|=kd$）：
  - 把 $U$ 拆成有序 $k$ 块 $(B_{j_1}, \dots, B_{j_k})$：有 $\dfrac{(kd)!}{(d!)^k}$ 种方式；
  - 选出使 $B_{j_1} \to B_{j_2} \to \dots \to B_{j_k} \to B_{j_1}$ 的 $\sigma|_U$：前 $k-1$ 个双射 $B_{j_1} \to B_{j_2}, \dots, B_{j_{k-1}} \to B_{j_k}$ 可任意选（共 $(d!)^{k-1}$ 种）；一旦它们固定，最后一个双射 $B_{j_k} \to B_{j_1}$ 与置换 $\tau := \sigma^k|_{B_{j_1}} \in S_{B_{j_1}}$ **一一对应**！
  - 因此单个循环的组合系数是：
    $$\frac{(kd)!}{(d!)^k} \cdot (d!)^{k-1} \;=\; \frac{(kd)!}{d!}$$
- 把总系数全部乘起来：
  $$\frac{1}{n!} \cdot \frac{1}{m!} \cdot \frac{n!}{\prod_j (k_j d_j)!} \cdot \prod_j \frac{(k_j d_j)!}{d_j!} \;=\; \frac{1}{m!} \prod_{j=1}^{\ell} \frac{1}{d_j!}$$
  $n!$ 和所有 $(k_j d_j)!$ **全部消光**！对每个长度为 $k$ 的循环独立对 $d \ge 1$ 和 $\tau \in S_d$ 求和，得到的**恰好就是**
  $$g_k := \sum_{d \ge 1} \frac{1}{d!} \sum_{\tau \in S_d} |G[d]^\tau|\, z_k^{t_1(\tau)} z_{2k}^{t_2(\tau)} \cdots \;=\; Z_G(z_k, z_{2k}, z_{3k}, \ldots)$$
- 外层剩下 $\sum_{m \ge 0} \frac{1}{m!} \sum_{\bar{\sigma} \in S_m} |F[m]^{\bar{\sigma}}| \prod_{k \ge 1} g_k^{t_k(\bar{\sigma})} = Z_F(g_1, g_2, \dots) = Z_F \circ Z_G$！$\square$

### 3. 连通分解与指数公式（定理 8.30）
把 $F = E \circ F^{\mathrm{conn}}$ 与 $Z_E = \exp\!\left(\sum_{k \ge 1} \frac{z_k}{k}\right)$ 直接代入定理 8.23，**一行取对数**即得定理 8.30 的全部三条：
$$\log Z_F = \sum_{k \ge 1} \frac{1}{k} Z_{F^{\mathrm{conn}}}(z_k, z_{2k}, \ldots) \quad \Longrightarrow \quad \begin{cases} \log F(z) = F^{\mathrm{conn}}(z) & (z_1=z,\ z_{\ge 2}=0), \\ \log \widetilde{F}(z) = \sum_{k \ge 1} \frac{1}{k} \widetilde{F^{\mathrm{conn}}}(z^k) & (z_k = z^k). \end{cases}$$
这就完美解释了例 8.26 与例 8.28 的鲜明对照：
- **有序合成** $\mathrm{Comp} = \mathrm{Lin} \circ E_+$：因为 $Z_{\mathrm{Lin}} = \frac{1}{1-z_1}$ **只含 $z_1$**，所以 $\widetilde{\mathrm{Comp}}(z) = \frac{1}{1 - \widetilde{E_+}(z)} = \frac{1-z}{1-2z}$；
- **无序划分** $\mathrm{Par} = E \circ E_+$：因为 $Z_E$ 含所有 $z_k$，所以 $\log \widetilde{\mathrm{Par}}(z) = \sum_{k \ge 1} \frac{1}{k}\widetilde{E_+}(z^k) = \sum_{k, j \ge 1} \frac{z^{kj}}{k} = \sum_{j \ge 1} \ln\frac{1}{1-z^j}$，取指数立得整数分拆生成函数 $\prod_{j \ge 1}\frac{1}{1-z^j}$！

---

## 模块三：求导 $F'$、打点 $F^\bullet$ 与刚性物种（拆开 §9.1 定理 9.1 的黑盒！）

### 1. 拆开黑盒三：定理 9.1（$Z_{F'} = \frac{\partial}{\partial z_1} Z_F$）的 3 行严格证明
回顾 $F'[n] = F[[n] \amalg \{*\}]$，且 $\sigma \in S_n$ 作用在 $[n] \amalg \{*\}$ 上时强制固定额外点 $*$。  
对任意 $n \ge 0$，用两种方式计算加权和
$$W := \sum_{\substack{\widetilde{\sigma} \in S_{n+1},\ j \in [n+1] \\ \widetilde{\sigma}(j) = j}} |F[n+1]^{\widetilde{\sigma}}|\, \frac{z^{\mathrm{cyc}(\widetilde{\sigma})}}{z_1}$$
1. **先固定 $j \in [n+1]$ 再对 $\widetilde{\sigma}$ 求和**：由 $S_{n+1}$-对称性，每个 $j$ 的贡献都等于 $j = n+1$（把 $n+1$ 当作 $*$），此时 $\widetilde{\sigma}$ 对应 $\sigma \in S_n$ 且 $\frac{z^{\mathrm{cyc}(\widetilde{\sigma})}}{z_1} = z^{\mathrm{cyc}(\sigma)}$，故
   $$W = (n+1) \sum_{\sigma \in S_n} |F'[n]^\sigma|\, z^{\mathrm{cyc}(\sigma)}$$
2. **先固定 $\widetilde{\sigma} \in S_{n+1}$ 再对 $j$ 求和**：满足 $\widetilde{\sigma}(j) = j$ 的 $j$ 恰好有 $t_1(\widetilde{\sigma})$ 个（即 $1$-循环个数），而 $t_1(\widetilde{\sigma}) \cdot \frac{z^{\mathrm{cyc}(\widetilde{\sigma})}}{z_1} = \frac{\partial}{\partial z_1}\!\big(z^{\mathrm{cyc}(\widetilde{\sigma})}\big)$，故
   $$W = \sum_{\widetilde{\sigma} \in S_{n+1}} |F[n+1]^{\widetilde{\sigma}}|\, \frac{\partial}{\partial z_1}\!\big(z^{\mathrm{cyc}(\widetilde{\sigma})}\big)$$

两边同除以 $(n+1)!$（左边 $\frac{n+1}{(n+1)!} = \frac{1}{n!}$！），再对 $n \ge 0$ 求和，立得 **$Z_{F'} = \frac{\partial}{\partial z_1} Z_F$**！$\square$

### 2. 打点定理 $F^\bullet = Z \cdot F'$（定理 9.3 & 9.4）
一旦有了定理 9.1 与乘积定理 8.21，因为 $Z_Z = z_1$，立即免费得到：
$$Z_{F^\bullet} = Z_Z \cdot Z_{F'} = z_1 \frac{\partial}{\partial z_1} Z_F$$
（这正是你在第 8 讲 [L145](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L145) 敏锐看出来的：$Z_\varepsilon = z_1\frac{\partial}{\partial z_1} Z_E$，因为元素物种 $\varepsilon$ 本质上就是集合物种打一个点 $\varepsilon = E^\bullet$！）

### 3. 顺手点破讲义例 8.22 (6) 的一个经典迷惑点：二叉树 $B = 1 + B \cdot Z \cdot B$
讲义第 8 讲 [L280-L284](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L280-L284) 算出 $B(z) = \frac{1-\sqrt{1-4z}}{2z} = \sum_{n \ge 0} C_n z^n$（Catalan 数）。初学者常会疑惑：**$B(z)$ 不是 EGF 吗，为什么它的系数看起来像 OGF？**  
答案正好揭示了“**刚性物种（asymmetric / rigid species）**”的共性：
- 平面二叉树里每个节点都有明确的“左/右”位置，因此不存在任何非平凡重标自同构（仅 $\sigma = \operatorname{id}$ 能固定一棵标号二叉树，和 $\mathrm{Lin}$ 一模一样！）。
- 所以 $n$ 个顶点的**标号**二叉树有 $|B[n]| = n! \, C_n$ 个，除以 $n!$ 放进 EGF 里，正好得到 $B(z) = \sum C_n z^n$；同时 $Z_B(z_1, z_2, \dots) = B(z_1)$ 只含 $z_1$，从而 $\widetilde{B}(z) = B(z) = \sum C_n z^n$（无标号二叉树恰有 $C_n$ 个）！

---

## 模块四：物种方程的绝杀技 —— Joyal 证 Cayley 公式（§9.1 命题 9.5–9.7）

这一节是整个 species 理论的招牌名场面，核心思路极其干净，分三步看透：

1. **为什么常规路线要绕远路？**  
   由一棵有根树 $=$ 根顶点 $+$ 子树组成的有根树森林，立刻写出物种方程（例 9.5）：
   $$\mathrm{Tree}^\bullet = Z \cdot (E \circ \mathrm{Tree}^\bullet) \quad \Longrightarrow \quad \mathrm{Tree}^\bullet(z) = z \exp\big(\mathrm{Tree}^\bullet(z)\big)$$
   按传统分析方法，解这个隐函数方程需要动用 Lagrange 反演定理。

2. **Joyal 的绝妙绕道（“等势不同构”的物种替换）**：  
   不要去硬解 $\mathrm{Tree}^\bullet$，改去数**双根树（脊椎动物）** $\mathrm{Tree}^{\bullet\bullet}$（在一棵树上独立选一个起点和一个终点，允许重合，所以 $|\mathrm{Tree}^{\bullet\bullet}[n]| = n^2 |\mathrm{Tree}[n]|$）：
   - **一边看双根树**：起点到终点之间有唯一一条有向路径（构成一个**线序**），路径上每个点各挂着一棵有根树 $\implies$
     $$\mathrm{Tree}^{\bullet\bullet} \;\cong\; \mathrm{Lin} \circ \mathrm{Tree}^\bullet$$
   - **另一边看自映射 $\mathrm{End}[{X}] = \{f: X \to X\}$**：任何有限集上的自映射 $f$，不断迭代必然掉进若干有向环里——精确地说，令最终像 $\operatorname{eim}(f) := \bigcap_{n \ge 1} \operatorname{im}(f^n)$，则 $f|_{\operatorname{eim}(f)}$ 是 $\operatorname{eim}(f)$ 上的一个**置换**，而剩余所有点沿着 $f$ 的有向边指向各自落入的周期点，构成挂在 $\operatorname{eim}(f)$ 每个点上的有根树森林 $\implies$
     $$\mathrm{End} \;\cong\; \mathrm{Perm} \circ \mathrm{Tree}^\bullet$$

3. **一步收官（以及直接出双射！）**：  
   虽然 $\mathrm{Lin} \not\cong \mathrm{Perm}$，但二者的 EGF 完全相同（$\mathrm{Lin}(z) = \frac{1}{1-z} = \mathrm{Perm}(z)$），套用复合的 EGF 法则立刻得出：
   $$\mathrm{Tree}^{\bullet\bullet}(z) = \mathrm{Lin}(\mathrm{Tree}^\bullet(z)) = \mathrm{Perm}(\mathrm{Tree}^\bullet(z)) = \mathrm{End}(z)$$
   提取 $[z^n/n!]$ 系数得 $n^2 |\mathrm{Tree}[n]| = n^n$，故 **$|\mathrm{Tree}[n]| = n^{n-2}$**！
   - *更深一层*：这个证明甚至不止于生成函数——只要对每个大小 $m$ 任选一个具体的双射 $\mathrm{Lin}[m] \leftrightarrow \mathrm{Perm}[m]$（例如把单行记法读成置换的双射），把双根树“脊椎上的线序”替换成对应置换、同时保持挂在每个点上的有根树不动，就**直接得到了双根树与自映射之间的显式双射（Joyal 双射）**！

---

### 顺手汇总讲义原文中值得注意的 3 处小细节

1. **[第 8 讲 L234-L239](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L234-L239)**：定义 8.16 的复合写作 $\coprod_{f: X \twoheadrightarrow Y}$，严格应改为遍历集合划分 $\coprod_{\pi \in \mathrm{Par}[{X}]} F[\pi] \times \prod_{B \in \pi} G[B]$，避免对 $Y$ 重标造成重复计数。
2. **[第 8 讲 L181/L279 vs L132](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L132)**：前文把空集指示物种记作 $I$，后文例 8.9、例 8.22 又直接记作 $1$，其实指同一个物种（$1 = I$）；另外 [L395-L396](file:///D:/Vibe%20Coding/Blog/Hexo/site/content/articles/combinatorics-course-notes-08/combinatorics-course-notes-08.md#L395-L396) 的 $\mathrm{Par}_{\mathrm{conn}}, \mathrm{Perm}_{\mathrm{conn}}$ 与上文 $\mathrm{Graph}^{\mathrm{conn}}$ 上下标写法略有不统一。
3. **第 7 讲与第 8 讲的隐藏衔接**：第 7 讲 §7.1 刚讲完偏序集上的莫比乌斯反演，第 8 讲定理 8.30 的无标号指数公式 $\log \widetilde{F}(z) = \sum_{k \ge 1} \frac{1}{k}\widetilde{F^{\mathrm{conn}}}(z^k)$（把两边写成系数关系 $[z^n]\log \widetilde{F}(z) = \frac{1}{n}\sum_{d \mid n} d\,[z^d]\widetilde{F^{\mathrm{conn}}}(z)$）反解出 $\widetilde{F^{\mathrm{conn}}}$ 正好要用**数论莫比乌斯反演**——这把第 7 讲前半截和第 8 讲彻底串成一条线！

如果你接下来想接着按同样的风格梳理后面第 9.2–13 讲（极值集合论：线性代数方法、Katona 循环法、移位法、多项式方法、Kruskal–Katona 与下影方法），直接叫我喵！